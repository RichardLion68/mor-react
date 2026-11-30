// Migrated from Twine passage "ScavEngineTexts" (tags: nobr).
import {
  action,
  audio,
  either,
  el,
  goto,
  html,
  image,
  include,
  link,
  linkReplace,
  passage,
  popup,
  random,
  s,
  show,
  t,
  text,
  timed,
  values,
} from '../../api';
import { addhours, addmins } from '../../widgets';

export const meta = { name: 'ScavEngineTexts', tags: ['nobr'] };

export default function p_ScavEngineTexts() {
  if (s.scaving === 99) {
    html(
      " While scavenging outside an old factory, you stumble upon a cave-like entrance of some sort. It's probably a drainage pipe, large enough for you to stand upright inside it. <br>" +
        '<br>' +
        " There's an echo from falling water inside, making it sound like the pipe expands into a larger room. Or maybe it leads to the factory itself? ",
    );
  }
  text(' ');
  if (s.scaving === 1) {
    text(' ');
    if (s.action2 !== true && s.action3 !== true) {
      html(
        ' After walking in the damp darkness for a couple of minutes, you discover several more tunnels that connect to this larger tube at various heights. <br>' +
          '<br>' +
          "They all lead to a huge rectangular room that must've acted as a makeshift home to a family or a group of people. At least judging from the eerie, dilapidated coziness created by the chamber's former occupants.  ",
      );
      if (s.stokkespec87 !== 1) {
        html('<br><br>Some forgotten items are still lying about that could be useful or sold at the market.');
        s.stokkespec87 = true;
      }
      text(' ');
      if (s.merctold !== true) {
        html("<br><br> There's also a strange carving on one of the walls. It looks like a set of letters. ");
      }
      text(' ');
      if (t.gengirl !== undefined && s.slavetold !== true) {
        html('<br><br>');
        el('strong', {}, () => {
          show(t.gengirl, '_gengirl');
          text(': ');
        });
        html(
          '<em>' +
            "So sad… Look at that teddy-bear. And all the dirty mattresses. They must've lived here for a long time.</em>" +
            ' ',
        );
      }
      text(' ');
      if (t.genmerc !== undefined && s.slavetold !== true) {
        html('<br><br>');
        el('strong', {}, () => {
          show(t.genmerc, '_genmerc');
          text(': ');
        });
        html(
          '<em>' +
            "I know there were alotta' squatters in this area before the mayor ordered them to the ranches outside. Dunno if workin' 14 hours a day's better than livin' down here.</em>" +
            ' ',
        );
      }
      text(' ');
      s.slavetold = true;
      text(' ');
    }
    text(' ');
    if (s.action2 === true) {
      text(
        ' You move closer to the wall and observe a string of letters. You have no idea what they mean, but something tells you that they might be good to remember.  ',
      );
      if (s.quest_swg === undefined) {
        html('<br><br> Maybe you could investigate this further at the Town Hall in Hamilton Square. ');
      }
      text(' ');
      if (
        t.genmerc !== undefined &&
        s.quest_swg === undefined &&
        (t.genmerc === 'Ansel' ||
          t.genmerc === 'Connor' ||
          t.genmerc === 'Ayden' ||
          t.genmerc === 'Dexter' ||
          t.genmerc === 'Jack' ||
          t.genmerc === 'Loren' ||
          t.genmerc === 'Doyle')
      ) {
        html('<br><br>');
        el('strong', {}, () => {
          show(t.genmerc, '_genmerc');
          text(': ');
        });
        html(
          '<em>' +
            "Looks like some kind of military identification. SWG. I saw markings like that on a crawler once, back when I was pulling guard duty outside. The rest wasn't exactly the same, but… yeah. I recognize the layout.</em>" +
            ' ',
        );
        t.said = true;
        text(' ');
      }
      text(' ');
      if (t.kathere === true && s.quest_swg === undefined) {
        html('<br><br><strong>Kateryna:</strong> ');
        el('em', {}, () => {
          text(' ');
          if (t.said === true) {
            html(
              " Almost. It is an identification code, but not a military one. This place must've housed an SWG laboratory – probably something dealing with radionics and experimental signal technology.  <br>" +
                '<br>' +
                ' Hmm… (Long pause, studies the wall) The second block identifies the facility, while these smaller numbers probably refer to the research division and containment sector. Very interesting! ',
            );
          } else {
            text(
              " Oh… This is an SWG facility code. Not military – but scientific. Judging by the classification marks, this place must've housed a laboratory dealing with radionics and experimental signal technology. The second block identifies the facility, while these smaller numbers probably refer to the research division and containment sector. ",
            );
          }
          html("<br><br> I don't remember much details but yes, the Town Hall could be a good place to start. ");
        });
        text(' ');
      }
      html('<br><br>');
      include('Journal');
      text(' ');
      if (s.quest_swg === undefined) {
        text(' ');
        s.quest_swg = 1;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.action2 !== true && s.action1b !== true && s.action3 === true) {
      text(
        " After rummaging through whatever the family had left behind, you conclude that the cavern doesn't contain anything more of interest. ",
      );
      if (t.gengirl !== undefined && t.gengirlid !== 2) {
        html('<br><br>');
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(': ');
        });
        html('<em>I really wanna leave. This place creeps me out.</em> ');
      }
      text(' ');
      s.action1b = true;
      text(' ');
    }
    text('  ');
  }
  text(' ');
  if (s.scaving === 2) {
    text(' ');
    if (s.adpos === 1) {
      text(' ');
      if (s.adpos2 === 0) {
        text(" You're standing in front of an old three-story stone house with a sturdy metal door. ");
        if (s.ownjuno === 0 && s.stokkespec3 !== 1 && s.stokkespec3 !== 2) {
          html(
            '<br><br>' +
              " The house itself is nothing you’d normally take notice of if it wasn't for the young woman sitting right next to the door, almost hidden away in the shadows. She's sobbing and crying, obviously in some form of distress. ",
          );
          linkReplace(
            " The girl has her arms tied behind her back, and a rope around her ankles ensures she's unable to run away.",
            () => {
              text('The knots are really tight, likely causing her a great amount of pain. ');
            },
            true,
          );
          text(' ');
          if (t.gengirl !== undefined) {
            html('<br><br>');
            el('strong', {}, () => {
              show(t.gengirl, '_gengirl');
              text(': ');
            });
            html("<em>Look at that poor thing. We should check what's wrong with her.</em> ");
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.adpos2 === 1) {
        html(
          " You're standing in front of the young woman, who appears to be in her late teens or early 20s. She’s dirty and without shoes; wearing worn, burlap clothes. <br>" +
            '<br>',
        );
        if (s.action10 === false && s.action10b === false) {
          html(' She looks at you with pleading, terrified eyes. <br><br>');
          el('b', {}, () => {
            if (s.talk2 === false) {
              text('Girl:');
            } else {
              text('Juno:');
            }
          });
          html(' <em>Please… Please help me!</em> ');
        }
        text(' ');
      }
      text(' ');
      if (s.adpos2 === 2 && s.talk2 !== true) {
        html(
          ' <b>You:</b> <em>What’s your name, girl?</em><br><br>' +
            " The young woman takes a deep breath before responding. She's obviously very exhausted. <br><br><em>" +
            ' My… My name is Juno, Juno Rowena, I’m… I’m the daughter of Callestor Rowena. </em> ',
        );
        s.talk2 = true;
        text(' ');
      }
      text(' ');
      if (s.adpos2 === 3 && s.talk3 !== true) {
        html(
          ' You take one step closer and tower yourself over the young woman: <br><br><em>' +
            'What are you doing here? Why are you bound?</em><br><br>' +
            ' The terrified female tries to crawl even deeper into the shadows when you ',
        );
        if (s.crew >= 1) {
          text('and your crew');
        }
        html(
          " approach her. But the lenient question calms her somewhat, and she's able to respond: <br><br><em>" +
            "I'm… I’m a prisoner. Those who took me are inside the house... trying to break something open! They keep me as their slave, it's awful.... (sobbing)</em>" +
            '<br><br><em>' +
            'I’ve been under their mercy for over two weeks. They killed my uncle and just took me along with his other valuables! You have to save me! Please…</em>' +
            '<br><br>',
        );
        if (t.okadd !== true) {
          html('<center><strong>You already own the maximum number of household NPCs!</strong></center>');
        }
        text(' ');
        s.talk3 = true;
        text(' ');
      }
      text(' ');
      if (s.adpos2 === 4) {
        text(' ');
        if (s.action10 === true) {
          text(' ');
          s.junosay1 = true;
          html(
            ' <strong>You:</strong> <em>' +
              "That's terrible! Listen, if you need somewhere to stay, you're welcome to come live with me. I've got room for another person in my household, and I can promise you'll be treated well.</em>" +
              '<br><br>' +
              ' The girl looks up at you, her expression shifting from surprise to cautious excitement. For a moment, she seems unsure whether to take your offer seriously. <br>' +
              "<br><strong>Girl:</strong> <em>Wait... Are you serious? You'd really let me stay with you?</em><br>" +
              '<br> She glances down at her restraints before looking back at you. <br><br><strong>Girl:</strong>' +
              ' <em>' +
              "Ever since those bastards killed my last relative here in the city, I've had nowhere to go. No family, no home... Nothing. And now I'm stuck here, tied up like some animal.</em>" +
              '<br><br> She hesitates, studying your face as if trying to decide whether she can trust you. <br>' +
              '<br><strong>Girl:</strong> <em>' +
              "Look, I don't expect anything for free. I can cook, clean, help around the house... Whatever you need. Just get me out of these damn ropes and away from this place. Please!</em>" +
              ' ',
          );
        }
        text(' ');
        if (s.action10b === true) {
          html(
            " This is truly a fortunate day. You decide to speak out in a dominant voice while marveling at what you've just found: <br>" +
              '<br><em>' +
              "I was out looking for left-over materials, but I believe I’ve struck the motherload. You’ll make a fine addition to my household. Get up, you're coming with me!</em>" +
              '<br><br>' +
              " You cut the rope from the girl's ankles and arms before pulling her toward you. She looks up and says with a shivering voice: <br>" +
              '<br><em>What are you going to do with me? Please, let us discuss this…</em><br><br><strong>' +
              "You:</strong> <em>(Wry smile) Oh. I'll find you a suitable position once we return home.</em> ",
          );
        }
        text(' ');
      }
      text(' ');
      if (s.adpos2 === 5) {
        text(' ');
        if (s.action10b === true) {
          html(
            ' You push her up against the building and stare straight into the girl’s petrified eyes: <br><br>' +
              '<em>' +
              'Now follow me! Any attempts at running away will be severely punished. I’ll whip your ass so red that you’ll be begging me to fuck you instead. Do I make myself clear?</em>' +
              '<br><br>',
          );
          el('b', {}, () => {
            if (s.talk2 === false) {
              text('Girl:');
            } else {
              text('Juno:');
            }
          });
          html(" <em>(Sobbing) No, please, I promise… I'll follow… Just don’t hurt me!</em> ");
        }
        text(' ');
        if (s.action10 === true) {
          html(
            ' <strong>You:</strong> <em>' +
              "Sure. Someone as fine as you doesn't deserve to be treated like this. You should come with me if you want to live.</em>",
          );
          s.junosay1 = 1;
          html(
            '<br><br>' +
              ' You untie the girl and help her to her feet. She brushes the dust off her clothes and inspects her bruised wrists with a sigh. <br>' +
              '<br>',
          );
          el('b', {}, () => {
            if (s.talk2 === false) {
              text('Girl:');
            } else {
              text('Juno:');
            }
          });
          text(' ');
          el('em', {}, () => {
            text("I'm so... I'm so grateful. Thank you! ");
            if (s.talk2 === false) {
              text("I'm Juno, by the way.");
            }
          });
          text(' ');
        }
        text(' ');
        if (s.stokkespec3 === 2) {
          text(' ');
          s.descroll = random(1, 3);
          html(
            " It's not hard finding the well-chiseled tribal woman, who's taken refuge in an over-grown park. <br>" +
              '<br>',
          );
          if (s.avatars >= 2) {
            html(
              ' Your home is unfortunately still too crowded to take her in but checking up on Juno is never wrong. <br>' +
                '<br><strong>Juno: </strong>',
            );
            el('em', {}, () => {
              text(' ');
              if (s.descroll === 1) {
                text("I'm doing fine. There's an old lady who gives me vegetables, so I can cook my own food.");
              }
              text(' ');
              if (s.descroll === 2) {
                text("I'll be here. Waiting. I have nowhere else to go. ");
                if (s.stokkeen2 >= 1) {
                  text("This place is rather nice actually. If it wasn't for that glaring monk across the street.");
                }
                text(' ');
              }
              text(' ');
              if (s.descroll === 3) {
                text("I'm ready as soon as you have room for me. And again, thanks!");
              }
              text(' ');
            });
            text(' ');
          } else {
            html(' <strong>Juno: </strong>');
            el('em', {}, () => {
              text(' ');
              if (s.descroll === 1) {
                text("Are we all set? I'm ready when you are. ");
                if (s.stokkeen2 >= 1) {
                  text(
                    "I want to leave this place quickly… That monk across the street... He just stands there, staring at me for hours on end. It's creepy.",
                  );
                }
              }
              text(' ');
              if (s.descroll === 2) {
                text("Have you given it a second thought? I'd really appreciate if you could take me in. ");
                if (s.stokkeen2 >= 1) {
                  text(
                    "There's a monk in the other park across the street. He's shouting at me in an unknown language. And he doesn't look happy. I'm afraid he might jump over and finish me off.",
                  );
                }
                text(' ');
              }
              text(' ');
              if (s.descroll === 3) {
                text(
                  "It's not safe here. I… I would very much appreciate if you could escort me out of this dilapidated district. As a last favor. ",
                );
                if (s.stokkeen2 >= 1) {
                  text("That monk from across the street… He's just standing there staring at me for hours.");
                }
                text(' ');
              }
              text(' ');
            });
            text(' ');
          }
          text('  ');
          t.returned = true;
          text(' ');
        }
        text(' ');
        if (s.stokkespec3 === 3) {
          html(" <strong>You: </strong><em>It's time. Come with me.</em><br><br><strong>Juno: </strong>");
          el('em', {}, () => {
            text(' ');
            if (s.descroll === 1) {
              text("You're the best. After you!");
            }
            text(' ');
            if (s.descroll === 2) {
              text("Thank you. I'm just gonna take a pee in the bushes, then I'm all set.");
            }
            text(' ');
            if (s.descroll === 3) {
              text('Alright. After you, sir. (Smiling)');
            }
            text(' ');
          });
          text(' ');
          t.returned = true;
          text(' ');
          t.waitunset = true;
          text(' ');
        }
        text(' ');
        if (s.stokkespec3 !== 2) {
          html('<br><br>');
          delete s.stokkespec3;
          t.call = 4;
          include('IncludeSlave');
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.adpos2 === 6) {
        html(
          ' <strong>You:</strong> <em>' +
            "This is horrible... I'll cut you loose. Hurry! I'll deal with them if they come after you. Just run as fast as you can!</em>" +
            '<br><br>' +
            " You quickly untie the girl and shove her out onto the street. She looks bewildered at first, struggling to grasp that she's actually free. <br>" +
            '<br>',
        );
        el('strong', {}, () => {
          if (s.talk2 === false) {
            text('Girl:');
          } else {
            text('Juno:');
          }
        });
        html(
          ' <em>' +
            "I... Thanks. Really. I won't forget this. (Pauses) Listen, I know my way around household work. Cleaning, cooking… janitorial work. If you ever need an extra pair of hands, I wouldn't mind working for you. Could use a place to stay, anyway. This are… complicated at the moment.</em>" +
            '<br><br> She gives you a faint smile before glancing nervously down the street. <br><br>',
        );
        el('strong', {}, () => {
          if (s.talk2 === false) {
            text('Girl:');
          } else {
            text('Juno:');
          }
        });
        html(
          ' <em>' +
            'Anyway, I should get moving before those bastards come looking for me. Take care of yourself, alright?</em>' +
            '<br><br>' +
            " The girl hurries across the street and disappears among the crumbling ruins of Stokke Hills. She seems determined to make the most of her newfound freedom, but you get the impression she'd be willing to join your household if you ever decided to seek her out. <br>" +
            "<br> She'll be easy to track if you'd call in your debt and add her to your household later. ",
        );
        s.missiontake = true;
        text(' ');
        s.junosay1 = 1;
        text(' ');
        s.stokkespec3 = 1;
        text(' ');
      }
      text('  ');
    }
    text(' ');
    if (s.adpos === 2) {
      text('  ');
      if (s.adpos2 !== 2) {
        text(' ');
        if (s.stepsin === true) {
          html(
            ' The battered metal door isn’t locked - you’re able to enter the building without having to break it open. <br>' +
              '<br> Once inside, ',
          );
          show(s.crewword, '$crewword');
          text(
            ' observe a large hall that covers the entire ground floor. Concrete dust, old leaves, and various bits of debris litter the room and add to the atmosphere of decay and dilapidation. There’s a broad stairway at the opposite wall, leading down to some form of basement. ',
          );
          linkReplace(
            'A huge crack runs through the wall to your left.',
            () => {
              text('This building will probably collapse within the next few years…');
            },
            true,
          );
          html(
            '<br><br>' +
              ' There are four odd-looking military engravings embedded in the brick walls on either side of the room. <br>' +
              '<br>',
          );
          if (s.stokkespec4 === 1) {
            text(' You notice a faint, repetitive sound of metal hitting rock coming from the stairway. ');
            if (t.genmerc !== undefined) {
              html('<br><br>');
              el('strong', {}, () => {
                show(t.genmerc, '_genmerc');
                text(':');
              });
              html(" <em>What's that sound? Somethin's going on down in the basement.</em> ");
            }
            text(' ');
          }
          text(' ');
        } else {
          text(' You’re standing in the derelict hall. ');
          if (s.adpos3 === 0 && s.stokkespec4 === 1) {
            text('The sounds coming from below are still echoing throughout the building.');
          }
          text(' ');
        }
        text(' ');
        if (s.stepsin === true) {
          delete s.stepsin;
        }
        text(' ');
      }
      text(' ');
      if (s.adpos2 === 2) {
        text(
          ' You inspect the four engravings, from left to right; a lightning insignia, a skull, a large star, and finally a badge with three chevrons crowned by a small star. ',
        );
      }
      text('  ');
    }
    text(' ');
    if (s.adpos === 3) {
      text(' ');
      if (s.adpos2 !== 1 && s.adpos2 !== 3 && s.stokkespec4 <= 2) {
        text(
          ' You start to walk down the broad stone stairway with careful steps. The sound from below grows in strength as ',
        );
        if (s.crew >= 1) {
          text('your party moves');
        } else {
          text('you move');
        }
        html(
          ' deeper down into the basement. <br><br>' +
            ' After turning 45 degrees, the stairway ends in a long hallway built out of crumbling century-old masonry. Murky water, almost a foot deep, covers the floor. <br>' +
            '<br>' +
            " At the end of the hallway, two leather-clad adventurer-bandits are pounding their way through the wall with large sledgehammers. They've almost finished their work: you're able to see a massive metal gate appearing from behind the bricks. ",
        );
        linkReplace(
          ' The gate must have been hidden down here for many years. ',
          () => {
            text(
              'It’s an old high-tech gate with sliding doors, lacking visible handles or other opening mechanisms. ',
            );
          },
          true,
        );
        text(' ');
      }
      text(' ');
      if (s.adpos2 === 1) {
        html(
          ' <b>You:</b> <em>Hey, guys! What’s this? You need any help?</em><br><br>' +
            " The bandits immediately stop their work and turn toward you. One of them is relatively young, not older than 25, but the other, who's probably the duo's leader, is almost twice his age. It's the old guy who speaks out first: <br>" +
            '<br>',
        );
        el('em', {}, () => {
          text('Heey, well, well, what do we have here? A peeper');
          if (s.crew >= 1) {
            text(', and his little crew');
          }
          text(
            "? That's not good... You see... This here's our find, and we aint’ sharin’ it wit nobody! Not after we just figured out the fucking code!",
          );
        });
        html('<br><br>');
        if (s.girlid === 4 || s.avIn_girlid === 4) {
          html(
            ' <em>' +
              'Oh, and I see you took our little bitch with you. Well, we’ve grown tired of her, she’ll end up just like you, dead in the water. Haha!</em>' +
              '<br><br>',
          );
        }
        html(
          ' The old guy seems confident as he pulls up an automatic pistol and aims it at you. <br><br>' +
            ' The youngster instantly charges with his sledgehammer! ',
        );
      }
      text(' ');
      if (s.adpos2 === 2) {
        html(
          ' Your prize is right in front of you - a mysterious metal gate, no longer guarded by its excavators. <br>' +
            '<br>',
        );
        linkReplace(
          ' You observe a glowing keypad right next to the gate.',
          () => {
            text(
              'It has ten digits, and you suspect that the keypad must be an access panel to open the gate in front of you.',
            );
          },
          true,
        );
        text(' ');
      }
      text(' ');
      if (s.adpos2 === 3) {
        t.inspectdoor = true;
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
              if (s.string1 === 4 && s.string2 === 2 && s.string3 === 1 && s.string4 === 8) {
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
      text('  ');
    }
    text(' ');
    if (s.adpos === 4) {
      text(' ');
      if (s.adpos2 === 0) {
        text(' ');
        if (s.stokkespec2 !== 4) {
          html(
            " You walk past the metal gate and step right into a small room, less than five feet in diameter. In the middle of the room, a trapdoor reveals another, larger space below that's illuminated by electric lights. <br>" +
              '<br>' +
              ' After climbing down a metal ladder, you enter a bunker-like abode, fully equipped with rations, equipment and a strange-looking piece of metal, worn from age and usage. ',
          );
          if (t.anselhere === true) {
            html(
              '<br><br><strong>Ansel:</strong><em>Wow. Look at this, brother. Must be worth a fucking fortune.</em>' +
                ' ',
            );
          }
          text(' ');
        } else {
          text(" You're standing in the bunker-like abode deep below the ground in Stokke Hills. ");
        }
        text(' ');
      }
      text(' ');
      if (s.stokkespec1 !== true && s.adpos2 === 1) {
        html(
          ' After inspecting the piece of metal for a couple of minutes, you conclude it must be the upper chest-plate of one of the legendary H.U.L.C. utility armors. <br>' +
            '<br>' +
            " It's probably worth a great deal of cash if you find the right buyer – unless, of course, you want to gather enough pieces to assemble an armor set of your own. ",
        );
      }
      text(' ');
      if (s.adpos2 === 2) {
        text(' ');
        s.take = 1;
        html(' <strong>x1 H.U.L.C. armor part added to Inventory!</strong> ');
        s.adpos2 = 0;
        text(' ');
      }
      text('  ');
    }
    text('  ');
  }
  text(' ');
  if (s.scaving === 3) {
    text(' ');
    if (s.adpos === 0) {
      html(
        ' You\'re standing in front of an abandoned office building with peeling paint and broken windows, its doors open to reveal a dark interior full of dust and trash. A rusted sign hangs above the door, which reads "BARON &amp; SONS - SECURITY CONSULTANTS." <br>' +
          '<br>',
      );
      t.say = 1;
      include('CrewSay');
      text(' ');
      if (t.ok === 1) {
        html("<em>I really don't like these parts of Ikaanos. Everything's deserted.</em>");
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 1 && s.adpos2 !== 1 && s.adpos2 !== 2) {
      html(
        " After passing through the opening, you notice that there's something wrong about the air inside. It feels stale, like it hasn't been ventilated in some time. The walls are covered in graffiti and scrawled notes. There's no furniture, only a few scattered tables and chairs, most of them overturned or smashed. <br>" +
          '<br>' +
          " There's a massive steel gate barring your way into the back of the building. This must be the old gate people were talking about at Divine Juices.  <br>" +
          '<br>',
      );
      if (t.genmerc !== undefined) {
        html('<br><br>');
        el('strong', {}, () => {
          show(t.genmerc, '_genmerc');
          text(':');
        });
        html("' <em>What do you think is behind that door? Must be something valuable.</em> ");
      }
      text(' ');
    }
    text(' ');
    if (s.adpos2 === 1 && s.adpos !== 2) {
      text(
        " You approach the door and give it a tentative push, but it doesn't budge. You'll need a passcode to enter. ",
      );
      if (t.genmerc !== undefined) {
        html('<br><br>');
        el('strong', {}, () => {
          show(t.genmerc, '_genmerc');
          text(':');
        });
        html("' <em>Good luck finding that lying around in here.</em> ");
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 1 && s.adpos2 === 2 && s.open !== true) {
      t.inspectdoor = true;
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
            if (s.string1 === 2 && s.string2 === 5 && s.string3 === 2 && s.string4 === 9) {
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
    if (s.adpos === 2) {
      text(
        " The opening leads down to an underground chamber with nanite lamps on the walls. They're all flickering weakly, casting shadows around the room. The chamber is empty except for a few crates and the remains of a yellowish human skeleton dressed in tattered clothing.  ",
      );
      if (s.wateryspec3 <= 1) {
        html('<br><br> There are at least some items on the skeleton that look valuable enough to investigate.  ');
      }
      text(' ');
    }
    text('  ');
  }
  text(' ');
  if (s.scaving === 4) {
    text(' ');
    if (s.adpos === 0) {
      text(' ');
      s.actions2 = 0;
      text(' ');
      if (s.broloot === undefined) {
        s.broloot = 1;
      }
      text(' ');
      if (s.lidhealth === undefined) {
        s.lidhealth = 100;
      }
      text(' ');
      s.pic = 30;
      text(
        ' You approach an old factory building, a place that fills you with as much nostalgia as sorrow. Countless hours were spent here with your brother and the occasional friend years ago. It served as your clubhouse – a place to party, test scavenged weapons or build roaring fires without anyone giving a damn. ',
      );
      if (t.genmerc !== undefined) {
        html('<br><br>');
        t.ran = random(1, 10);
        el('strong', {}, () => {
          show(t.genmerc, '_genmerc');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (t.ran === 1) {
            text("I'll watch your back, Commander.");
          }
          text(' ');
          if (t.ran === 2) {
            text("So, this is the place you were tellin' me about, Commander.");
          }
          text(' ');
          if (t.ran === 3) {
            text('Looks abandoned. Just the way scavengers like it.');
          }
          text(' ');
          if (t.ran === 4) {
            text('Hard to believe kids used to hang around a dump like this.');
          }
          text(' ');
          if (t.ran === 5) {
            text("If there's something hidden in there, we'll find it.");
          }
          text(' ');
          if (t.ran === 6) {
            text('Funny how old places can stick with you. Even after all these years.');
          }
          text(' ');
          if (t.ran === 7) {
            text(
              '(Looks behind shoulder) I think I saw something back down the road. (Long pause) Something that spells trouble.',
            );
          }
          text(' ');
          if (t.ran === 8) {
            text('You guys certainly were adventurous, hanging around a place like this.');
          }
          text(' ');
          if (t.ran >= 9) {
            text("This must be pre-Severance. They don't build gates like those anymore.");
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (s.quest_bro === 3 && s.effect === true) {
        text(' ');
        s.crows = true;
        text(' ');
      }
      text(' ');
      if (t.gengirl !== undefined && s.quest_bro === 3) {
        t.ran = random(1, 4);
        html('<br><br>');
        el('strong', {}, () => {
          show(t.gengirl, '_gengirl');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (t.ran === 1) {
            text("Hey, look. That's the Blue Charuks' insignia over there. Maybe they've claimed this place already? ");
            if (t.gengirlid === 2) {
              text('Those guys are crazy. Even worse than my old crew.');
            }
          }
          text(' ');
          if (t.ran === 2) {
            text('Are you certain this is the right place?');
          }
          text(' ');
          if (t.ran === 3) {
            text('Finally… Wow. This place is big.');
          }
          text(' ');
          if (t.ran === 4) {
            text('What a nest. (Laughs) no wonder you liked this place as a kid.');
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 1) {
      text(' ');
      s.pic = 31;
      text(' ');
      if (s.action === 0) {
        html(
          ' You enter the building through a sliding door and step right into what feels like home – more home than that mansion up in Redhaven.  <br>' +
            '<br>' +
            " The sound of pigeons, the rustling of the leaves outside and the faint smell of oil is like a rush of the most pristine denaar resin. Even if the skyscrapers of Hamilton Square tower in the background, it feels like you're a million miles away from civilization right now. <br>" +
            "<br> There's a strange-looking hieroglyph recently painted on the brick wall to the north. ",
        );
        if (s.aca_wolf >= 4) {
          text(
            "You're certain you've seen a similar symbol in a book that Professor Wolf had in one of his lectures. How peculiar.",
          );
        }
        text(' ');
        if (s.broloot === 1) {
          html(
            '<br><br>' +
              'There are also several items in here that could be sold on the market – some metal pieces you recognize from years ago, as well as a batch of newly dropped equipment, probably left by squatters.',
          );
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
            text("By the Moons, this place looks like it's ready to implode. ");
            if (t.gengirlid !== 2) {
              text('We should make our business short, Sir.');
            } else {
              text("And probably scavenged by raiders already. I can still smell em' in here.");
            }
          });
          text(' ');
        }
        text(' ');
        s.action = 1;
        text(' ');
      }
      text(' ');
      if (s.adpos2 === 1 && s.event === 0) {
        text(' ');
        s.pic = 32;
        text(" You are looking at a mesmerizing symbol that's almost pulling you toward itself.  ");
        if (s.aca_wolf <= 3) {
          html(
            '<br><br>' +
              " How odd. You're almost certain that you've recently dreamed about this emblem, or whatever you should call it. ",
          );
        }
        text(' ');
        s.event = 1;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.action1 === true && s.broloot === 1) {
      html(
        ' Hidden beneath an old crate, you find the legendary "Silver Sword" – which is, in reality, nothing more than a DuraSteel support rod salvaged from an ancient spaceship. Your brother used it to knight countless local urchins into what he proudly called his "kiddy army." Their job was simple: keep the clubhouse safe, intact and free of scavengers. Somehow, it worked far better than anyone would have expected. <br>' +
          '<br> There are also other debris and odd items that you think could be worth something. <br><br>',
      );
      s.take = 1;
      el('strong', {}, () => {
        html(
          ' "The Silver Sword" added to Inventory.<br> Steel (x5) added to Inventory.<br>' +
            ' Combat Knife (x1) added to Inventory.<br> Merchandise (x12) added to Inventory. ',
        );
        s.ownss += 1;
        s.steel += 5;
        s.swag += 12;
        s.ownknife += 1;
        text(' ');
      });
      text(' ');
      s.broloot = 2;
      text(' ');
    }
    text(' ');
    if (s.adpos === 2) {
      text(' ');
      if (s.action3 !== true) {
        text("You're standing in the factory's main room.");
      }
      text(' ');
      if (s.action3 === true) {
        text('You climb up the squeaky stairs and are now standing on the factory floor again.');
        s.action3 = false;
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 4) {
      text(' ');
      s.pic = 33;
      text(' ');
      if (s.actions2 === 0) {
        html(
          ' You move further into the factory and investigate the place you know hides the entrance down to the cellar. <br>' +
            '<br>',
        );
      }
      text(' ');
      if (s.actions2 === 0 && s.lidhealth <= 99 && s.lidhealth >= 1) {
        text(
          " There's also an old hatch tucked away in one of the corners, concealing the entrance to the secret hideout you and your brother used years ago. ",
        );
      }
      text(' ');
      if (s.actions2 === 1) {
        text(' ');
        s.skillroll = random(1, 100);
        text(' ');
        s.chance = s.masterstrength;
        text('  ');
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
        if (t.ownsledge === 0) {
          s.chance -= 30;
        }
        text(' ');
        if (t.ownsledge >= 1) {
          s.chance += 10;
        }
        text(' ');
        t.roll = random(5, 19);
        text(' ');
        t.str = true;
        text(' ');
        t.hit = random(1, 2);
        text(' ');
        if (s.skillroll >= 50) {
          s.stampoints -= 1;
        }
        text(' ');
        if (s.stampoints <= 2 && s.lidhealth >= 1) {
          t.nomores = true;
        }
        text(' ');
        if (t.nomores === true) {
          html(
            '<br><br><center><div class="red">STAMINA POINTS DEPLETED!<br>' +
              "Try again after you've had some rest.</div></center>",
          );
        }
        text(' ');
        if (s.actions2 === 1 && s.lidhealth <= 99 && t.nomores !== true) {
          text(' ');
          s.actions2 = 0;
          text(' ');
          s.pic = 36;
          text(' ');
          if (s.chance >= 1) {
            text(' ');
            include('Success');
            html('<br><br> You strike at the lid with a massive blow! <br><br>');
            s.lidhealth -= t.roll;
          } else {
            text(' ');
            include('Fail');
            html('<br><br> You strike at the lid with a massive blow! <br><br>');
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.lidhealth === 100) {
        html(
          " After clearing a thick coat of gravel and dirt underneath one of the old machines, you look at a familiar sight; the hatch. You and your brother's ultimate hiding place.  <br>" +
            '<br>' +
            ' Joseph has secured it by wedging gravel and rocks around its sides, making it impossible to open without using brute force. <br>' +
            '<br> There are some sizable stones nearby but equipping a <strong>sledgehammer</strong>' +
            ' would make this a lot easier. ',
        );
        if (t.ownsledge <= 0) {
          html(
            "You're able to purchase one at the <strong>general store in Redhaven</strong>" +
              ". Don't forget to add the sledgehammer to <strong>a weapon slot</strong>.",
          );
        }
        s.lidhealth = 99;
        html('<br><br>');
      }
      text(' ');
      if (s.lidhealth <= 0) {
        html(
          " You've forced your way through the hatch, revealing a narrow cellar stair that leads down to a small room beneath the building. <br>" +
            '<br><br>',
        );
      }
      el('div', { class: 'storybottom' }, () => {
        if (s.lidhealth < 0) {
          s.lidhealth = 0;
        }
        el('center', {}, () => {
          html('<strong>HEALTH (METAL HATCH)</strong><br>');
          if (s.lidhealth >= 50) {
            el('div', { class: 'green' }, () => {
              show(s.lidhealth, '$lidhealth');
              text('/100');
            });
          } else {
            el('div', { class: 'red' }, () => {
              show(s.lidhealth, '$lidhealth');
              text('/100');
            });
          }
        });
      });
    }
    text(' ');
    if (s.adpos === 5) {
      text(' ');
      if (s.adpos3 !== 1) {
        text(' ');
        if (s.action2 === true) {
          text(' ');
          if (s.pic === 35) {
            html(
              " Holding your father's old revolver brings back a million memories that completely overflow you emotionally. It's the most beautiful thing you've ever seen, even if it's in need of a polish. <br>" +
                '<br> Your <strong>WILLPOWER (+1)</strong> has increased!',
            );
            s.masterwill += 1;
            text(' ');
            if (s.brolearn === undefined) {
              s.brolearn = 0;
            }
            text(' ');
          } else {
            text(" You're standing in a familiar cellar room underneath an old factory. ");
          }
          text(' ');
        }
        text(' ');
        if (s.action2 !== true) {
          html(
            ' You climb down into a dark room thick with stale air and the weight of years gone by. But despite the dust, debris and decay, the place feels strangely comforting – almost like a warm, motherly womb welcoming you home. <br>' +
              '<br>' +
              " There's a familiar chest tucked away underneath the staircase. You remember it from your childhood years. It's unlocked. ",
          );
          s.action2 = true;
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos3 === 1) {
      text(
        ' You spend some time down in the basement, soaking in old memories and nostalgic remnants of a bygone era. ',
      );
      if (s.brolearn === undefined) {
        s.brolearn = 0;
      }
      text(' ');
      s.pic = 34;
      text(' ');
      if (s.brolearn <= 1) {
        html('<br><br>');
        if (s.broway >= 1 && s.broway <= 39) {
          text(' ');
          s.brolearn += 1;
          html(' Suddenly, you remember something your brother said a long time ago: <br><br>');
          el('div', { class: 'tex14px padd10left padd10right' }, () => {
            el('em', {}, () => {
              text(' ');
              if (s.broway === 11) {
                text(' ');
                if (s.brolearn === 1) {
                  text('One day, ');
                  show(s.pcFirstName, '$pcFirstName');
                  text(
                    ", you'll have slaves on your own. I promise. When you do, you gotta remember something really important. Treat them with kindness, okay? Raana is a cruel world that we didn’t choose to live in. But we're here, and we need to make this place as great as we possibly can. A humanitarian utopia, in the dark vastness of space. ",
                  );
                  t.raise = 2;
                  text(' ');
                }
                text(' ');
                if (s.brolearn === 2) {
                  text('Hey, ');
                  show(s.pcFirstName, '$pcFirstName');
                  text(
                    ". Meet Sara. This is the girl I've been telling you about. She's 15. Close to your age. Treat her like family, okay? Even if she's technically household goods. There are too many young slave girls out there crying themselves to sleep – Sara will not be one of them. ",
                  );
                  t.raise = 5;
                  text(' ');
                  s.pic = 37;
                  text(' ');
                }
                text(' ');
              }
              text(' ');
              if (s.broway === 12) {
                text(' ');
                if (s.brolearn === 1) {
                  text(
                    "Surviving is everything, brother. Okay? Now, this is the first lesson of many that I'll give you in the art of combat survival. It doesn’t matter if it's you or our future slaves – everyone on Raana needs to be taught how to fight. Alright, ready underneath the tree in five minutes!",
                  );
                  t.raise = 6;
                  text(' ');
                }
                text(' ');
                if (s.brolearn === 2) {
                  text(
                    "This is Sara. The girl I've been tellin' you about? Yeah, yeah, I know I bought her with our father's money but he'll be so satisfied with her when he and mom return from New Tokyo. You know how my philosophy, okay? We'll be doin' our slaves a great favor if we teach them how to fight. Now I'm gonna pitch the two of you against each other!",
                  );
                  t.raise = 8;
                  text(' ');
                  s.pic = 37;
                  text(' ');
                }
                text(' ');
              }
              text(' ');
              if (s.broway === 13) {
                text(' ');
                if (s.brolearn === 1) {
                  text('Oh, ');
                  show(s.pcFirstName, '$pcFirstName');
                  html(
                    ". (Laughs) Have another beer. I know you're still a horny, mindless teenager that just wants to screw and/or kill everything. But don’t bring that attitude to the Academy, okay? That is, if you still plan on enrolling? <br>" +
                      '<br>' +
                      "You should. Knowledge is everything. Knowledge is the light that guards us from spiraling down into complete anarchy. It's our damn Moongiven responsibility to pass on that knowledge. Who knows, maybe we're the last piece of humanity in the entire universe?",
                  );
                  t.raise = 1;
                  text(' ');
                  s.pic = 39;
                  text(' ');
                }
                text(' ');
                if (s.brolearn === 2) {
                  html(
                    "Now that our parents will be away for six months, I have full responsibility over this household and it's denizens (cunning smile). <br>" +
                      '<br>',
                  );
                  show(s.pcFirstName, '$pcFirstName');
                  text(
                    "! It's time to prepare you for the Academy. You'll be working with Sara here, our new sla… family member. Her father was about to sell her on the market, so he could save his younger children from starvation. Good thing I caught her before she'd end up at some depraved Spheremaster. Now, remember to treat her like your own sister, okay? Platonically! Haha. Alright, first lesson for today is… ",
                  );
                  s.pic = 37;
                  text(' ');
                  t.raise = 9;
                  text(' ');
                }
                text(' ');
              }
              text(' ');
              if (s.broway === 14) {
                text(' ');
                if (s.brolearn === 1) {
                  show(s.pcFirstName, '$pcFirstName');
                  html(
                    ". The girl resting in my bedroom right now? That's Sara, our new family member. She's about your age so you should get on famously together. <br>" +
                      '<br>' +
                      'Haha, and you know me. There\'s only one proper use for young girls – and that is to "utilize" their bodies in your bed. As lovers, mind you! Not as toys. Very, very important to understand that. Do you want to fuck a dead fish strapped to the rack downstairs, or do you want to make love to a warm, moaning body that shivers from ecstasy as you plow through it? <br>' +
                      '<br>' +
                      " Tonight, you and I will take Sara out for dinner and warm her up. There's a thing or two I feel I need to teach you. ",
                  );
                  t.raise = 10;
                  text(' ');
                }
                text(' ');
                if (s.brolearn === 2) {
                  html(
                    'I cannot tell you enough about the importance of consensual sex, brother. Okay, we can both agree that sex is the only thing that matters – both you and I will fuck for as long as our dicks are still there, right? Haha.  <br>' +
                      '<br>',
                  );
                  s.pic = 39;
                  html(
                    ' True sexual enjoyment, however, comes only from sharing it with the girl. Okay, you could easily purchase a scrawny teenager from the market down in Watery Eyes for a thousand bucks and fuck her senseless in the dungeon. Power! Yeah! Domination! Cool! Then what? How about love? How about ecstasy?  <br>' +
                      '<br>' +
                      " Come with me brother. I'm gonna share Sara with you. She's ready, and so devout in serving us that she can't think of anything else. ",
                  );
                  t.raise = 11;
                  text(' ');
                }
                text(' ');
              }
              text(' ');
              if (s.broway === 15) {
                text(' ');
                if (s.brolearn === 1) {
                  html(
                    "I'm heading out again. It's trapper season. I want you to come with me. This will be our new household servant's first time and I think I could teach the both of you a thing or two about survival. I'm talking about Sara, the young girl. Not the old lady who wipes our floors on Thursdays. Haha! <br>" +
                      '<br>' +
                      " The monsoon is over, tent's ready. We'll have a great time together. Sara's so looking forward to get to know you a little better. ",
                  );
                  s.pic = 39;
                  text('  ');
                  t.raise = 4;
                  text(' ');
                }
                text(' ');
                if (s.brolearn === 2) {
                  html(
                    "This is how you skin a palian lizard. There's a secret to it. Sara can't handle the knife very well with her small hands so I'll need your help.  <br>" +
                      '<br>' +
                      " Now that our parents are gone for three months, I'm in charge. You know what that means? Yeah. Haha. A trek! Don't look so sad. This time, I want you to go alone with Sara. I've taught both of you a great deal about survival and I have nothing against sharing her, if you know what I mean? She gotta be in on it, though. No rough play? Sara's my porcelain doll!",
                  );
                  t.raise = 4;
                  text(' ');
                }
                text(' ');
              }
              text(' ');
              if (s.broway === 21) {
                text(' ');
                if (s.brolearn === 1) {
                  text('Here, ');
                  show(s.pcFirstName, '$pcFirstName');
                  html('. Come. Sit. Have a beer with me.  <br><br>');
                  s.pic = 39;
                  html(
                    " Okay, so… you probably noticed our new slave? Sara. She's inside the guest room right now, sobbing for all I know. Probably scared. That's good. Fear keeps her on her toes. It will eventually make her more compliant and careful around here.  <br>" +
                      '<br>' +
                      " Anyway. She'll be our new, designated house maid. I'll use her as a bedslave too, of course, when my favorite whore at Furry's isn’t available. You're not allowed to touch her, however. Is that understood? Slaves become unfocused when they have several Masters to attend to. If you were my friend. No worries. I'd let you fuck her. But you're my brother. You live here. I hope you understand. Well. You better understand! Haha. ",
                  );
                  t.raise = 1;
                  text(' ');
                }
                text(' ');
                if (s.brolearn === 2) {
                  text('So. ');
                  show(s.pcFirstName, '$pcFirstName');
                  html(
                    ". It's your birthday! And I know what you want as a present. Believe me. You've been looking at Sara for over six months now.  <br>" +
                      '<br>',
                  );
                  s.pic = 38;
                  text(
                    " And, because it's a special occasion, I'll let you have her for the night. I've instructed the young thing – she'll give you a good ride. Trust me. That little ass is becoming really good at it. Haha! Anyway, congratulations, brother! You're the man!  ",
                  );
                  t.raise = 10;
                  text(' ');
                }
                text(' ');
              }
              text(' ');
              if (s.broway === 22) {
                text(' ');
                if (s.brolearn === 1) {
                  show(s.pcFirstName, '$pcFirstName');
                  text(
                    ". Meet Sara. She's a scrawny thing, don’t you think so? Haha. 15, or… was it 16? Yeah, about your age, brother. I'm gonna leave the two of you alone out here in the yard. I wanna see some bruises on both of you when I return. Sara here's a street-smart girl. She can bring an unexpectedly hard punch to a fight.",
                  );
                  t.raise = 6;
                  text(' ');
                }
                text(' ');
                if (s.brolearn === 2) {
                  html(
                    '(At the shooting range) … What did I say, brother? Steady your aim, pull the trigger - slowly. Don\'t think too much. Find that… "reflex" I\'ve been telling you about. Okay?  <br>' +
                      '<br>' +
                      " The teenage pussy over there is waaay better than you are. Haha. Yeah, Sara's a real catch. I'm going away soon – I'll need a good sidekick that I can also screw in the tent at night.  ",
                  );
                  t.raise = 7;
                  text(' ');
                }
                text(' ');
              }
              text(' ');
              if (s.broway === 23) {
                text(' ');
                if (s.brolearn === 1) {
                  html(
                    " Okay, brother. I'm in charge now that our parents have left for New Tokyo. You and our new girl here, Sara, will both be lectured in the piano room, okay. <br>" +
                      '<br>',
                  );
                  s.pic = 37;
                  text(
                    " She's your age, so you'll get on famously together! But keep your hands away – or it might be you who end up in the dungeon. Haha! ",
                  );
                  t.raise = 9;
                  text(' ');
                }
                text(' ');
                if (s.brolearn === 2) {
                  html(
                    "Damn… That Sara… What an idiot. She's street-smart. But that's where her smartness ends. NOT Academy material. That slut failed her exam even after I threatened to force her to wear a butt-plug at school. <br>" +
                      '<br>',
                  );
                  s.pic = 39;
                  text(
                    " Anyway. I'm going away for three months. I'll leave her in your responsibility. Just reading and lecturing. No fucking! Okay?   ",
                  );
                  t.raise = 12;
                  text(' ');
                }
                text(' ');
              }
              text(' ');
              if (s.broway === 24) {
                text(' ');
                if (s.brolearn === 1) {
                  text(
                    "Hey, brother! I know you're mad at me for not letting you use Sara. But come on, I don’t want to share my sex toy with my brother! That's disgusting. Spraying our loads in the same ass? Haha. No way. ",
                  );
                  s.pic = 39;
                  html(
                    '<br><br>' +
                      " I'll tell you what I'm gonna do. I know these two sisters who used to live with Molly Paine. You know that bondage bitch from outside Ikaanos? They're staying at Furry's. I'll pay for them. They're yours for the night.  ",
                  );
                  t.raise = 3;
                  text(' ');
                }
                text(' ');
                if (s.brolearn === 2) {
                  html(
                    "My brother! Happy birthday! You're getting old! Wow. You were just a kid a couple of years ago. Haha. Time flies. <br>" +
                      '<br>',
                  );
                  s.pic = 38;
                  html(
                    " Anyway, I'm gonna let go of my rules for one night. Just because you're the best.  <br><br>" +
                      " In one hour, Sara will walk into your room and stay there for 24 hours. Do whatever you want with her, okay? I've been training her for a couple of years now and she's really, really good at pleasuring a man – with very few limitations, if you know what I mean. Haha. Enjoy, good Sire!  ",
                  );
                  t.raise = 13;
                  text(' ');
                }
                text(' ');
              }
              text(' ');
              if (s.broway === 25) {
                text(' ');
                if (s.brolearn === 1) {
                  html(
                    "Hey. Brother! You wanna follow me out on a hunting trip next week? I've just acquired a new girl that I thought we could take with us. Her name's Sara and she's such a catch. She'll serve us in the tents, cook dinner, ready our pelts. It'll be a blast! <br>" +
                      '<br>',
                  );
                  s.pic = 39;
                  text(
                    ' I\'ll make sure to teach you a thing or two about hunting. You\'re more than old enough to begin "the advanced course", so to speak. Haha!  ',
                  );
                  t.raise = 14;
                  text(' ');
                }
                text(' ');
                if (s.brolearn === 2) {
                  html(
                    "Hey, brother! I have some important business to attend to in New Tokyo. That… thing dad mentioned in his letter. Our family's last hope. If we can't fix this, we'll be in serious fucking trouble. <br>" +
                      '<br>',
                  );
                  s.pic = 37;
                  text(
                    " You're too young to be of use… So, I want you to take my slave, Sara, and head out in East Corazon. Same place we went last year? To make things more fun for you, I've hidden something. Here's a treasure map. Follow the clues. If you show me the cache when I get back, I'll let you have Sara for a whole week. Good luck, brother.  ",
                  );
                  t.raise = 15;
                  text(' ');
                }
                text(' ');
              }
              text(' ');
              if (s.broway === 31) {
                text(' ');
                if (s.brolearn === 1) {
                  html(
                    "What are you doing in here, brother? Reading through our father's Earth books again? I said those were strictly forbidden. I'll fucking burn them the moment our old man dies of a heart attack. Equality. Ha! Such stupidity will only get you killed in Ikaanos. <br>" +
                      '<br>',
                  );
                  s.pic = 37;
                  text(
                    " Alright. Meet Sara. She's our new cock sleeve. Ready to start workin' right away. Mostly household chores. But feel free to use her in any way you want. Just as you're allowed to use a bucket from the pantry.  ",
                  );
                  t.raise = 16;
                  text(' ');
                }
                text(' ');
                if (s.brolearn === 2) {
                  html(
                    "Did you hear about that uprising at The Docks? Probably those Ryzan monks again. Fucking losers. They wanna free all slaves? Yeah, try that and see what happens. This society will crumble to dust. And we'll find what's left of humanity working as buttslaves for Beryll Monkeys.  <br>" +
                      '<br>' +
                      " I'm so mad I'm gonna make Sara work extra hard, in the house and in my bed, just to make a statement against those fucking monks.  ",
                  );
                  s.pic = 39;
                  text(' ');
                  t.raise = 2;
                  text(' ');
                }
                text(' ');
              }
              text(' ');
              if (s.broway === 33) {
                text(' ');
                if (s.brolearn === 1) {
                  html(
                    'Ah. My dear, dear brother. Welcome. Sit. Hey, Sara! Come, fetch my brother another beer. Hurry. <br>' +
                      '<br>',
                  );
                  s.pic = 39;
                  text(
                    " Haha, look at how she walks. Stiff? (Snickering) Yeah. It's her third day with my largest buttplug up her ass. She failed her exam. Now she's paying for it. There are so many ways you can punish a slave through her tight ass – spanking, penetration, walking on all fours, exposure, ice cubes… I have at least ten other techniques as well I need to teach you. They fear the whip, but there's so much more than just that.  ",
                  );
                  t.raise = 3;
                  text(' ');
                }
                text(' ');
                if (s.brolearn === 2) {
                  html(
                    " Come, sit. I'll happily teach you some history too, brother. Now that it's Sara's winter break, I'm over my head in trying to squeeze some information into that young little head of hers. <br>" +
                      '<br>',
                  );
                  s.pic = 39;
                  html(
                    " It's been tough. That's why she's naked. Yeah, and she'll be naked through her entire semester. It's actually pretty efficient. A student, especially a girl, will learn so much more if she breaks through her \"private\" boundaries. Knowing that her teacher sees her, that her titties are hanging in the open like two ripe apples.  <br>" +
                      '<br>' +
                      " It also provides me with the energy I need to rabble dates and historical names without falling asleep. Just knowing that I'll be screwing that tight, little ass tonight. Mmh!   ",
                  );
                  t.raise = 17;
                  text(' ');
                }
                text(' ');
              }
              text(' ');
              if (s.broway === 32) {
                text(' ');
                if (s.brolearn === 1) {
                  html(
                    "Welcome back brother! How was your tour to Lake City? You still smell of beer so I can imagine how it was. Haha. Anyway, I've been busy homeschooling my new slave here. … Meet Sara.  <br>" +
                      '<br>',
                  );
                  s.pic = 37;
                  html(
                    " She looks injured? Yeah, I've been training her with the wooden swords but her limp is actually from something… else. She's not… advancing as fast as I want so from now on, she fights with a large butt plug up her ass.  <br>" +
                      '<br>' +
                      " I thought she'd take a round against you. Right away. If you defeat her, we'll take her down to the dungeon and continue our training there. If she defeats you, she'll only have to wear the middle butt plug when going to bed tonight. Might be more comfortable as she'll be blowing my cock until at least midnight. <br>" +
                      '<br> Alright. The yard in five!  ',
                  );
                  t.raise = 17;
                  text(' ');
                }
                text(' ');
                if (s.brolearn === 2) {
                  html(
                    " Brother? Are you still sleeping? It's time for the finals! Come outside in five or I'll have old Conrad come here and wake you up with his fucking belt. You're a fucking adult now! <br>" +
                      '<br>' +
                      " Alright, here we are. Sara, all naked, except her dual dildo belt. For her, it's just like wearing regular panties, right, slave? <br>" +
                      '<br>',
                  );
                  s.pic = 40;
                  html(
                    '<em><strong>Sara:</strong></em> Yes, Master. They feel very… natural (fake smile). Thank you. <br>' +
                      '<br>' +
                      "  And look at you, brother. So spoiled. Sleeping in, drinking alcohol every fucking day. You're a disgrace. But there's a way to correct all that. If you defeat Sara here, she's yours for a month. A fully-trained vixen, that knows she'll be a cum dumpster if she loses. She'll fight you with all her spirits.  <br>" +
                      '<br> Begin! ',
                  );
                  if (s.melee >= 70) {
                    text(' ');
                    t.raise = 18;
                    text(' ');
                  } else {
                    text(' ');
                    t.raise = 6;
                    text(' ');
                  }
                  text('  ');
                }
                text(' ');
              }
              text(' ');
              if (s.broway === 34) {
                text(' ');
                if (s.brolearn === 1) {
                  html(
                    "Brother. Have another beer. So, ehm. I have my eyes on this new girl. Sara. She has the right age, not too sassy, street-smart, from a poor family. I've talked to her dad and he doesn’t object to her signing a document that'll make her mine for life, in exchange for a couple of thousand dollars. She'll save her little sisters from an even worse fate by doing so. <br>" +
                      '<br>',
                  );
                  s.pic = 39;
                  html(
                    " Haha, although. I don’t know about worse. I thought we'd give her the proper introductions right away. Down in the dungeon. I mean, she's signing herself to me by her own free will! I can do what I want without regret. HAHA! <br>" +
                      '<br>' +
                      " Alright, cheers for a great year! Our dad's having some issues financing his business but that'll all change soon. And we might need some distraction to get ourselves back on track! ",
                  );
                  t.raise = 3;
                  text(' ');
                }
                text(' ');
                if (s.brolearn === 2) {
                  html(
                    "Come in, brother. Happy, fucking birthday! So, you're no longer a kid. How does that feel? Haha. Alright, Sara here has something she wants to say. <br>" +
                      '<br>',
                  );
                  s.pic = 38;
                  html('<em><strong>Sara:</strong></em> Young Mister ');
                  show(s.pcLastName, '$pcLastName');
                  text(
                    '. Happy. Birthday (fake smile). I am wholeheartedly happy to announce that I am to be your whore for an entire week. Courtesy of my great Master and mentor, Joseph ',
                  );
                  show(s.pcLastName, '$pcLastName');
                  text('. You want your celebrations to begin in the dungeon, or in your bedroom?    ');
                  t.raise = 18;
                  text(' ');
                }
                text(' ');
              }
              text(' ');
              if (s.broway === 35) {
                text(' ');
                if (s.brolearn === 1) {
                  html(
                    "Alright, brother. Are you ready for the big trip? Our jungle expedition? Everything is ready. We're leaving tomorrow. <br>" +
                      '<br>',
                  );
                  s.pic = 37;
                  html(
                    " Oh, you wanna know who this little sleeve is? Her name's Sara. She'll be our pleasure slave, cook and forager while we're out in the jungles. <br>" +
                      '<br>' +
                      " She's signed herself voluntarily to save her sisters from prostitution. What a noble, little lassie, right? Now, let's really show what kind of fate she's saved her sisters from! So she know that she's done the right thing. Haha!  ",
                  );
                  t.raise = 19;
                  text(' ');
                }
                text(' ');
                if (s.brolearn === 2) {
                  html(
                    "It's time for your big trip, brother. The one I've prepared you for since the last monsoon. Moonshit. You're more than fucking ready! Right? Yeah. … Take the Corazon-Kenji route and meet me at Krishna Falls. Okay? You'll spend roughly two weeks in the jungles, tuning your survival skills. <br>" +
                      '<br>',
                  );
                  s.pic = 39;
                  html(
                    " You'll take my sleeve, Sara, with you. She's trained in the arts of gathering food. Make sure she has her collar on all the time. Don’t want her escaping. She'll comfort you in the tent if you get too lonely. And she'll know what food to collect if you're running short on supplies. <br>" +
                      '<br> Alright! Good luck! ',
                  );
                  t.raise = 19;
                  text(' ');
                }
                text(' ');
              }
              text(' ');
            });
          });
          if (s.brolearn === 1 || s.brolearn === 2) {
            html("<br> Cherishing your brother's old words has increased your  ");
            el('strong', {}, () => {
              text(' ');
              if (t.raise === 1) {
                text('INTELLIGENCE (+1)!');
                s.masterint += 1;
              }
              text(' ');
              if (t.raise === 2) {
                text('WILLPOWER (+1)!');
                s.masterwill += 1;
              }
              text(' ');
              if (t.raise === 3) {
                text('Bondage skill (+3)!');
                s.bondskill += 3;
              }
              text(' ');
              if (t.raise === 4) {
                text('Survival skill (+2)!');
                s.survival += 2;
              }
              text(' ');
              if (t.raise === 5) {
                text('CHARISMA (+2)!');
                s.mastercharm += 2;
              }
              text(' ');
              if (t.raise === 6) {
                text('Melee skill (+2)!');
                s.melee += 2;
              }
              text(' ');
              if (t.raise === 7) {
                text('Ranged skill (+2)!');
                s.ranged += 2;
              }
              text(' ');
              if (t.raise === 8) {
                text('STRENGTH (+1)!');
                s.masterstrength += 1;
              }
              text(' ');
              if (t.raise === 9) {
                text('Academics skill (+1)!');
                s.aca += 1;
              }
              text(' ');
              if (t.raise === 10) {
                text('Copulation skill (+2)!');
                s.fuckskill += 2;
              }
              text(' ');
              if (t.raise === 11) {
                text('Kissing skill (+2)!');
                s.kisskill += 2;
              }
              text(' ');
              if (t.raise === 12) {
                text('Copulation (+3) and Academics skill (+1)!');
                s.aca += 1;
                s.fuckskill += 3;
              }
              text(' ');
              if (t.raise === 13) {
                text('Copulation (+2) and Kissing skill (+2)!');
                s.kisskill += 2;
                s.fuckskill += 2;
              }
              text(' ');
              if (t.raise === 14) {
                text('Copulation (+2) and Survival skill (+2)!');
                s.survival += 2;
                s.fuckskill += 2;
              }
              text(' ');
              if (t.raise === 15) {
                text('INTELLIGENCE (+1) and Survival skill (+2)!');
                s.survival += 2;
                s.masterint += 1;
              }
              text(' ');
              if (t.raise === 16) {
                text('Copulation (+2) and Kissing skill (+2)!');
                s.fuckskill += 2;
                s.kisskill += 2;
              }
              text(' ');
              if (t.raise === 17) {
                text('Manipulate skill (+2)!');
                s.manipulate += 2;
              }
              text(' ');
              if (t.raise === 18) {
                text('Copulation (+2) and Bondage skill (+2)!');
                s.bondskill += 2;
                s.fuckskill += 2;
              }
              text(' ');
              if (t.raise === 19) {
                text('Copulation (+2) and Survival skill (+2)!');
                s.survival += 2;
                s.fuckskill += 2;
              }
              text(' ');
            });
            text(' ');
          }
          text(' ');
        } else {
          html(
            ' <strong>' +
              'Complete "The Last Relative" Chapter 2 to enable anecdotes from your brother\'s past life!  </strong>',
          );
        }
        text(' ');
      }
      text(' ');
      addhours(1);
      s.daycount += 10;
      s.stampoints += 2;
      html("<br><br> You've regained <strong>2 Stamina Points!</strong> ");
      s.adpos3 = 2;
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.scaving === 5) {
    text(' ');
    if (s.adpos === 0) {
      text(' You ');
      if (s.crew >= 2) {
        text('and your crew');
      }
      html(
        " climb over fallen granite blocks and wedge through heaps of rusted metal. It's a deplorable sight. One of Skyguard's many lost battles against the raiders in Westside Swamps. <br>" +
          '<br>' +
          " You narrowly escape the watchful eyes of the area's new owners after passing a guard standing on top of a makeshift patrol tower adjacent to the old Skyguard fortress. <br>" +
          '<br>' +
          ' Five minutes later, standing in the shadows of an old derrick, you observe a Durasteel gate, with a keypad glowing eerily blue on its left side. ',
      );
    }
    text(' ');
    if (s.adpos === 1) {
      text(
        ' Your standing in front of a Durasteel gate. You can either guess the password or try hacking the door with a handheld computer. ',
      );
      if (s.complevel <= 0) {
        html("<br><br><strong>You don't own a field computer. Hacking options disabled!</strong>");
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 2) {
      t.inspectdoor = true;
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
            if (s.string1 === s.hulk1 && s.string2 === s.hulk2 && s.string3 === s.hulk3 && s.string4 === s.hulk4) {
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
    if (s.adpos === 3) {
      html(
        " You're standing inside an old water reservoir. The pump carries the S.E.A sigil. The Space Exploration Agency. This machine must be well over 300 years old; and it's still working. <br>" +
          "<br> There's a removable lid on the front. Opening it would give you access to the water supply.  ",
      );
    }
    text(' ');
    if (s.adpos === 4) {
      text(' ');
      s.manhole = true;
      text(" You've opened the lid and are looking down on a swirl of streaming water.  ");
    }
    text(' ');
    if (s.adpos === 5) {
      text(' ');
      s.take = 1;
      text(' ');
      timed('1s', () => {
        text(' ');
        if (s.effect === true) {
          audio('complete', 'play');
        }
        text(' ');
      });
      html(
        ' You pour the contents of the pouch given to you by the Caravan Master into the water supply. <br>' +
          '<br><div class="blink_me"><strong>Task completed!</strong></div><br><em>' +
          "The Space Marines at Kasey's Orifice will now fight with reduced Health!</em> ",
      );
      s.quest_hulk = 2;
      text(' ');
      delete s.hulk1;
      text(' ');
      delete s.hulk2;
      text(' ');
      delete s.hulk3;
      text(' ');
      delete s.hulk4;
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.scaving === 6) {
    text(' ');
    if (s.adpos === 1) {
      text(" You're standing inside the great hall in the temple of Yidhra. ");
    }
    text(' ');
    if (s.adpos === 0) {
      html(
        ' You enter the great temple of Yidhra. This place was once crowded with worshippers who danced naked around a coral-white statue of a beautiful woman. Unlike its devotees, the statue is still here – standing eerily quiet deeper inside the great hall. <br>' +
          '<br>' +
          " There are bullet holes all over the walls – looking like someone's been swirling around in here with a brush soaked in black paint. The holes are a silent reminder of what happens when another belief angers, and even threatens, the Church of The Two Moons. ",
      );
      if (s.npc.av18.state <= 0) {
        html(
          "<br><br><strong>There's someone else here!</strong>" +
            ' You can hear whispering voices coming from deeper inside the temple.  ',
        );
      }
      text(' ');
      if (t.genmerc !== undefined && t.genmerc !== 'Seve') {
        html('<br><br>');
        el('strong', {}, () => {
          show(t.genmerc, '_genmerc');
          text(':');
        });
        html(
          ' <em>' +
            'Creepy place. I heard rumors that the cultists of Yidhra shared the same consciousness. Weird place. Weird… God….</em>' +
            ' ',
        );
      }
      text(' ');
      s.adpos = 1;
      text(' ');
    }
    text(' ');
    if (s.adpos === 2) {
      text(' ');
      if (s.quest_yid === undefined && s.adpos2 === 0) {
        html(
          " After searching through two adjacent rooms, you stumble upon a young girl in a deplorable sleeping chamber. An even younger boy is hiding behind her. The girl's body is completely covered in dirt, and she wears the typical hunter garment of the northern tribalists – a rare sight in Ikaanos today. <br>" +
            '<br>' +
            '  The room is empty except for a couple of blankets and a worn backpack lying on the floor in front the two children.  <br>' +
            '<br>' +
            ' The girl speaks out after a couple of seconds, in the broad accent common among first-wave tribalists: <br>' +
            '<br>',
        );
        el('em', {}, () => {
          text('Who are you? What do you want? This is our place. We have nothing of value you can take, ');
          linkReplace(
            'Tuwa!',
            () => {
              html(
                ' Tuwa! <b>(A call name used by tribalists when referring to "City Dwellers" or Second Wavers.)</b>',
              );
            },
            true,
          );
        });
        html('<br><br>');
        if (t.genmerc !== undefined) {
          text(' ');
          el('strong', {}, () => {
            show(t.genmerc, '_genmerc');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            if (t.genmerc === 'Ansel') {
              text("Oh. These kids won't last long in a place like this");
            } else {
              text('Oh, what a sad sight');
            }
            text('.');
          });
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.adpos2 === 1) {
        html(
          " <strong>You: </strong><em>Nah, I don't believe you. Hand over that backpack. Now, little cunt!</em>" +
            "<br><br> The girl's confidence melts away completely as your words sink in. <br><br><strong>" +
            'Girl: </strong><em>Okay, okay, please, just don’t hurt us!</em><br><br>' +
            " The girl throws you the backpack before scurrying out from the building together with her younger brother. They're moving with an incredible speed, looking almost like rats, and you have no chance of catching up with the urchins before they're gone. <br>" +
            '<br><strong>12 units of Merchandise added to inventory!</strong><br><br>',
        );
        s.swag += 12;
        if (s.cslot1 >= 1) {
          show(s.cs1_name, '$cs1_name');
          html("'s <strong>Affection (-3)</strong> toward you has decreased!");
          s.cs1_aff -= 3;
          html('<br><br>');
        }
        text(' ');
        if (s.cslot2 >= 1) {
          show(s.cs2_name, '$cs2_name');
          html("'s <strong>Affection (-1)</strong> toward you has decreased!");
          s.cs2_aff -= 1;
          html('<br><br>');
        }
        text(' ');
        if (s.cslot3 >= 1) {
          show(s.cs3_name, '$cs3_name');
          html("'s <strong>Affection (-2)</strong> toward you has decreased!");
          s.cs3_aff -= 2;
          html('<br><br>');
        }
        text(' ');
        if (s.cslot4 >= 1) {
          show(s.cs4_name, '$cs4_name');
          html("'s <strong>Affection (-3)</strong> toward you has decreased!");
          s.cs4_aff -= 3;
          html('<br><br>');
        }
        text(' ');
        s.nokids = true;
        text(' ');
      }
      text(' ');
      if (s.adpos2 === 2) {
        html(
          ' <strong>You:</strong> <em>' +
            "Hey, take it easy. I'm not gonna hurt you. Who are you, and what are you doing here?</em><br><br>" +
            ' The girl sighs before responding. She speaks in a jarring tone and you have to focus hard to catch her syllables: <br>' +
            '<br>',
        );
        el('em', {}, () => {
          text('We live here. We… We have nowhere else to go. But this is not a good place. ');
          linkReplace(
            'Hassis',
            () => {
              html('Hassis <b>(A call name used by tribalists when referring to raiders, freebooters and bandits)</b>');
            },
            true,
          );
          text(
            " want to take us on the outside, and the howlers live behind the sealed gateway in here. At least the Hassi scum don't dare enter this place and snatch us. They fear the howlers!",
          );
        });
        text(' ');
      }
      text(' ');
      if (s.adpos2 === 3) {
        html(
          ' <strong>You:</strong> <em>Wait, what gateway? What are you talking about?</em><br><br><strong>' +
            'Girl:</strong><em>' +
            " The red door below the three mouths. It's behind the whispering woman. The white statue. But don't go there! It's dangerous.</em>" +
            '<br><br><br><br>',
        );
        t.questname = 'The Temple of Doom';
        include('QuestStart');
        text(' ');
        s.quest_yid = 1;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 3) {
      text(
        ' The statue of Yidhra still stands in front of a titanic altar. The statue itself must be at least 25 feet tall. ',
      );
      for (t.seve of values(s.npc)) {
        text(' ');
        if (
          t.seve.girlid === 215 &&
          t.seve.analwear >= 50 &&
          t.seve.dayblock === 999 &&
          t.seve.masterlove >= 40 &&
          s.quest_seve5 === 1
        ) {
          text(' ');
          t.seveok = true;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (t.seveok === true) {
        html(
          '<br><br>' +
            " While investigating the huge statue, Seve starts looking around, smiling, while holding her hands over her sore ass. After a moment of silence, her strange gaze lands on you, and you're immediately catapulted back to the last, rough session the two of you shared; the memory is so strong that you can almost feel Seve's cramping sphincter embracing your shaft right there in the eeriness of this ancient temple. <br>" +
            '<br><strong>Seve:</strong> ',
        );
        el('em', {}, () => {
          text(' What do you really know about the followers of Yidhra, Mr. ');
          show(s.pcLastName, '$pcLastName');
          html(
            '? There are so many stories going around about this… officially extinct cult. (Long pause) Some stories are more hidden than others, however.  <br>' +
              '<br>' +
              " There's one that few historians can tell you about, an anecdote, or whatever you should call it, that I found it in a dimly-lit section of the great library at The Academy.  <br>" +
              '<br>' +
              ' Did you know that the true Avatars of Yidhra, that were conceived by the so-called "sacred temple virgins", could only come from intercourse that didn’t remove their virginal state? <br>' +
              '<br>' +
              ' The male temple priests\' main task was to fuck the sacred virgins anally and orally, until they were filled with such enormous amounts of semen that it would "transfer" internally from their bellies and intestines over to their wombs? It was the priests\' belief that their manjuices had that power, even if it would require the virgins to have sex during every waking hour of their lives. <br>' +
              '<br>' +
              ' The old books actually state that some avatars were conceived this way. Of course, since the virgins were more or less covered with semen on a daily basis, a real scientist would say it came from the "spillage" and not actually from semen that migrated internally. <br>' +
              '<br>' +
              ' The sheer number of cocks and loads those virgins were required to take is… unfathomable. But what a sexy thought. (Shivering voice) Getting screwed in your ass for 12-14 hours each day, while another priest dumps his load in your stomach. We only know a small amount of what went on inside these walls. ',
          );
        });
        html('<br><br> Your <strong>Occult skill (+2)</strong> has increased! ');
        delete s.quest_seve5;
        text(' ');
        s.occult += 2;
        text(' ');
      }
      text('  ');
    }
    text(' ');
    if (s.adpos === 4) {
      html(
        " You're standing in front of a sealed metal door, covered in large bullet holes, just like the rest of this Moon-forsaken ruin. <br>" +
          '<br>' +
          " You can hear a strange humming, almost singing, sound around you. The ventilation system is probably still working, despite the temple's deplorable state.  <br>" +
          '<br> The door is sealed by a powerful bolt-mechanism that you can unlock from your side. ',
      );
    }
    text(' ');
    if (s.adpos === 5) {
      html(
        " There's a loud shrieking sound when you move the bolt mechanism two inches to the right. <br><br>" +
          " You've successfully unlocked the door and look down a dwindling concrete stairway. ",
      );
    }
    text(' ');
    if (s.adpos === 6 || s.adpos === 10) {
      text(' ');
      addmins(18);
      text(' ');
      s.daycount += 3;
      text(' ');
      if (s.action3 !== true) {
        text(' ');
        s.metalstair = true;
        html(
          ' You walk through the door and begin climbing down a narrow staircase that descends at least 50 feet before reaching another floor. <br>' +
            '<br>' +
            " And the sight that meets you is incredible. You enter an old tunnel, illuminated by high-tech nanite lamps that must've shed their light on this place for over 300 years. <br>" +
            '<br>' +
            " This place must be pre-Severance. Not even the top masons of The Ikaanian Builder's guild could create something like this today. <br>" +
            '<br>' +
            " There's a closed chamber to your right and the tunnel continues forward before turning out of sight. ",
        );
        if (t.genmerc !== undefined) {
          html('<br><br>');
          el('strong', {}, () => {
            show(t.genmerc, '_genmerc');
            text(':');
          });
          html(" <em>It's almost too quiet down here.</em> ");
        }
        text(' ');
        if (s.mctraithaunt >= 100 && s.action7b !== true) {
          html(
            '<br><br>' +
              " You are suddenly overwhelmed by memories of Ikaanos' cold underground tunnels, the swirling blackness that seeps through everything – even in your deepest dreams.  <br>" +
              '<br>' +
              " Some may confuse the sounds that echo in the distance for those of a regular sewer, but you can feel them, they're here. You are somehow aware of their presence. Eventually, a soul-grasping panic attack overwhelms you - your legs grow weak and you have trouble breathing. If feels like you move forward, you might not make it back.  <br>" +
              '<br> Your <strong>WILLPOWER (-1)</strong> has decreased! ',
          );
          s.masterwill -= 1;
          text(' ');
          s.action7b = true;
          text(' ');
        }
        text(' ');
      } else {
        text(' ');
        if (s.action4 !== true) {
          text(' ');
          t.inroom = true;
          text(' ');
          addmins(18);
          text(' ');
          s.daycount += 3;
          html(
            " You open two white doors and step into a storage room. It's illuminated by the same type of lamp as in the main corridor.  <br>" +
              '<br>' +
              ' The room is surprisingly clean – if it wasn’t for the putrid remains of a corpse in one of the corners. <br>' +
              '<br>' +
              " The decaying humanoid must've been here for several months. He's missing one leg and it looks like he's crawled into this chamber from outside, at least judging from the dried blood trail on the floor leading up to the corpse. ",
          );
          if (t.genmerc !== undefined) {
            html('<br><br>');
            el('strong', {}, () => {
              show(t.genmerc, '_genmerc');
              text(':');
            });
            html(' <em>Moons. The smell!</em> ');
          }
          text(' ');
        } else {
          text(' ');
          t.inroom = true;
          html(
            " You've found a very interesting book that you're able to read once you've returned home. <br><br>" +
              " It's a notebook belonging to a man called Fredrik Amber. <br><br><strong>Journal updated!</strong> ",
          );
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 7) {
      text(
        ' After walking the abandoned hallway for only 30 seconds, three monstrous abominations suddenly appear and run toward you with incredible speed! ',
      );
      s.monsters = true;
      text(' ');
    }
    text(' ');
    if (s.adpos === 8) {
      text(' ');
      addmins(18);
      text(' ');
      s.daycount += 3;
      text(' ');
      if (s.abwon === true) {
        html(
          ' The herd or undead corpses just continue moving forward, like a caravan of wagons plowing through grass, and leave you bloodied and hurt on the dirty floor behind them. <br>' +
            '<br>' +
            ' They disappear into an adjacent corridor, but will probably return soon to run you over again! <br>' +
            '<br> You have no other choice than to bolt up through the stairs and run from this place. ',
        );
      } else {
        html(
          " You marvel at the sight of your dead enemy, lying in rotten heaps of flesh on the floor in front of you. What the fuck was that? What's going on?  <br>" +
            '<br>',
        );
        t.say = 2;
        include('CrewSay');
        text(' ');
        if (t.ok === 2) {
          html(" <em>This shit is crazy. We're deep down in caverns no man should walk. Let's head back.</em> ");
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 12) {
      html(
        ' You continue deeper into the burrowing service tunnels. <br><br>' +
          " Despite the unyielding erosions from Red River's underground streams, this place has stood mostly intact for over a quarter of a millennia. You cannot hide your astonishment while looking at this late pre-severance architectural wonder that displays the human race at its technological apex. <br>" +
          '<br>' +
          ' Unfortunately, even DuraSteel-reinforced concrete cannot withstand the forces of Raana. The tunnel has collapsed at several connecting passageways, and the main corridor ends after approximately 150 yards. <br>' +
          '<br>' +
          " Maybe Kasey's Park offers another entry to these forgotten catacombs?  Right now, you cannot continue and have no other option than to head back to the surface.  ",
      );
      addmins(18);
      text(' ');
      s.daycount += 3;
      text(' ');
    }
    text(' ');
    if (s.adpos === 50) {
      text(' ');
      if (s.action5 !== true && s.action6 !== true && s.addkids !== 1) {
        text(' ');
        if (s.npc.av18.state === 0 && s.npc.av19.state === 0) {
          text(" You're standing in front of the two kids again. ");
        }
        text(' ');
        if (s.npc.av18.state >= 1 && s.npc.av19.state === 0) {
          text(" You're standing in front of Loden. ");
        }
        text(' ');
        if (s.npc.av18.state === 0 && s.npc.av19.state >= 1) {
          text(" You're standing in front of Laika. ");
        }
        text(' ');
        if (s.npc.av18.state === 1 && s.npc.av19.state === 1) {
          html(' <strong>Both tribal kids have been added to your household!</strong> ');
        }
        text(' ');
      }
      text(' ');
      if (s.action5 === true && s.addkids !== 1) {
        text(' ');
        addmins(6);
        text(' ');
        s.daycount += 1;
        html(
          ' You manage to gather the following information about the two tribalist kids: <br><br>' +
            ' Laika, aged 14, and her brother Loden, age ten, belong to the ',
        );
        action('northern tribes', () => {
          s.history = 13;
          popup('History');
        });
        text(
          ' living in the foothills of the Beryll mountain range. They are mostly unaffected by the urbanization of their kin in New Eden and shun Second Wavers like the plague. That is understandable, since over 70% of their tribesmen have been enslaved by the Ikaanians since after the ',
        );
        action('Severance', () => {
          s.history = 2;
          popup('History');
        });
        html(
          '. <br><br>' +
            " Slave hunters attacked Laika's tribe four months ago and she and her brother were forced to work as Gritter Slaves for several weeks before they had a chance to run away. By then, the children's parents had been sold to the ranches and disappeared into the gray masses of workers, hundreds of miles away from the ruins their daughter and son now call their home.   ",
        );
      }
      text(' ');
      if (s.action6 === true && s.action6b !== true && s.addkids !== 1) {
        text(' ');
        t.ran = random(1, 7);
        html(" You supply Laika and Loden with two days' worth of food. <br><br><strong>Laika:</strong> ");
        el('em', {}, () => {
          text(' ');
          if (t.ran === 1) {
            text("Thanks, Tuwa. What do you want for it? Oh, it's free. What's the catch?");
          }
          text(' ');
          if (t.ran === 2) {
            text("Thanks Tuwa. But this doesn’t mean we'll be your haratcha slaves. Got it?");
          }
          text(' ');
          if (t.ran === 3) {
            text('Thank you. We could come work at your farm where you grow these. If you promise to be kind.');
          }
          text(' ');
          if (t.ran === 4) {
            text('What do you want for this, Tuwa? We can pay with labor. As long as I don’t have to lay in your bed!');
          }
          text(' ');
          if (t.ran === 5) {
            text('Tuwa. Thank you. We could labor at your mansion if you want us to pay back?');
          }
          text(' ');
          if (t.ran === 6) {
            text('You are more kind than other deamon-dwellers. Thank you.');
          }
          text(' ');
          if (t.ran === 7) {
            text('Me, my brother and the spirits thank you, Tuwa.');
          }
          text(' ');
        });
        text(' ');
        s.take = 1;
        text(' ');
        s.foodstuff -= 5;
        text(' ');
        addmins(6);
        s.daycount += 1;
        html('<br><br>');
        if (s.dayblock === 999 && s.masterlove <= 59 && s.bondage <= 0) {
        }
        if (s.cslot1 >= 1 && s.cs1_aff <= 59) {
          show(s.cs1_name, '$cs1_name');
          html("'s <strong>Affection (+1)</strong> toward you has increased!");
          s.cs1_aff += 1;
          html('<br><br>');
        }
        text(' ');
        if (s.cslot2 >= 1 && s.cs2_aff <= 59) {
          show(s.cs2_name, '$cs2_name');
          html("'s <strong>Affection (+1)</strong> toward you has increased!");
          s.cs2_aff += 1;
          html('<br><br>');
        }
        text(' ');
        if (s.cslot3 >= 1 && s.cs3_aff <= 59) {
          show(s.cs3_name, '$cs3_name');
          html("'s <strong>Affection (+1)</strong> toward you has increased!");
          s.cs3_aff += 1;
          html('<br><br>');
        }
        text(' ');
        if (s.cslot4 >= 1 && s.cs4_aff <= 59) {
          show(s.cs4_name, '$cs4_name');
          html("'s <strong>Affection (+1)</strong> toward you has increased!");
          s.cs4_aff += 1;
          html('<br><br>');
        }
        text(' ');
        s.action6b = true;
        text(' ');
      }
      text(' ');
      if (s.addkids === 1) {
        html(
          ' <strong>You:</strong> <em>' +
            "Hey, this is no place for two kids. I have room in my house up at Redhaven. Want to come live with me? You could be of use – and I'll provide you with food and a small salary. What do you say?</em>" +
            '<br><br>' +
            ' Laika looks at you with a glimmer of hope in her eyes before they turn dark and suspicious again. <br>' +
            '<br><strong>Laika:</strong> <em>' +
            "Our Matra told us never to trust Tuwas. But I guess... We have little choice. I am a big woman but my brother needs better shelter. (Long pause) Alright. I agree. But don't try to sell us, okay, or do anything stupid. I will claw your eyes out I swear by Adum!</em>" +
            ' ',
        );
        delete s.addkids;
        text(' ');
      }
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.scaving === 7) {
    text(' ');
    if (s.adpos === 0) {
      text(' ');
      delete s.blackg1;
      html(
        ' With smoke still oozing from bullet holes in the surrounding tree trunks, you step forward and gaze upon a mysterious crate, about 15x7 feet in size. <br>' +
          '<br>' +
          " You recognize its craftsmanship. It's an old shipping container from the Mastersphere. It must've been dropped or lost from one of the ageing space shuttles that still do runs between Ikaanos and the Sphere. <br>" +
          '<br>',
      );
      t.say = 2;
      include('CrewSay');
      text(' ');
      if (t.ok === 2) {
        html("<em>Hey boss. I think we're rich.</em>");
      }
      text(' ');
    } else {
      html(
        ' You open the side door by pressing a switch and pulling a large brass handle. The crate swings open and reveal an unusual sight for a container of this magnitude. <br>' +
          '<br>' +
          " There are used women's clothes strewn across the floor, and a couple of broken mastersphere furniture pieces that would have been worth thousands if they had survived this obviously very brutal landing. <br>" +
          '<br>' +
          " You're about to leave it all behind in a bout of severe disappointment when you observe a high-tech case underneath a formal dress. ",
      );
    }
    text(' ');
  }
  text(' ');
  if (s.scaving === 8) {
    text(' ');
    if (s.booster === 1) {
      html(
        " You enter William Hanbard's general store. A typical lower-class shop that offers beets, grain, rice, corn, and a few other basic neccesities. That's probably why you didn’t know this place existed up until now. <br>" +
          '<br>' +
          " There's an old hunch-back man standing behind a worn counter with ancient glass fitters that suggests his workbench is actually of pre-severance construction. It's probably worth more than his entire store if he could find the right collector. <br>" +
          '<br><strong>William:</strong> ',
      );
      el('em', {}, () => {
        text('Yes, how can I help you');
        if (s.masterage <= 39) {
          text(' boy');
        } else {
          text(' old chap');
        }
        text('?');
      });
      text(' ');
    }
    text(' ');
    if (s.booster === 2) {
      html(
        ' <strong>You: </strong> <em>' +
          'Donovan sent me. He said you could hook me up with something to boost my… shortcomings.</em><br><br>' +
          ' The old man snarls and responds with a smile: <br><br>',
      );
      el('em', {}, () => {
        text("Yeah one of his little runners told me you were comin'. So, you're one of those rich ");
        if (s.masterage <= 35) {
          text('kids');
        } else {
          text('folks');
        }
        html(
          " who can't find enough energy to play that stupid game everyone up at Whitehav's doin'? <br><br>" +
            ' Anyway, yeah, I have a few syringes left. Pristine Denaar-X. Synthetic. 100% pure. ',
        );
      });
      text(' ');
    }
    text(' ');
    if (s.booster >= 3) {
      html(
        '<center><strong>WARNING!</strong></center><br>' +
          ' DX (short for Denaar-X) enhances your Strength, Dexterity, Stamina, Stamina Regeneration points, Charm, Manipulate, Melee and Stealth skill. <br>' +
          '<br> Each shot boosts all these skills with +20 (up to a maximum of 130).  <br><br>' +
          ' However, "taking the X-train" means that you\'re hooked. All affected skills will decrease with two points per day until they reach 25 or until your Withdrawal days are 0. Getting off the train means you\'ll have to go through several months of training before becoming yourself again. <br>' +
          '<br><strong>Current stock:</strong> ',
      );
      show(s.boosters, '$boosters');
      html(
        '.  <br><br><center><strong><em>' +
          'You can apply a DX injector at Your Home &gt; Drugs (Syringe icon, bottom right).</em></strong>' +
          '</center>',
      );
    }
    text(' ');
  }
  text(' ');
  if (s.scaving === 9) {
    html(
      " Stopping for thirty minutes to look at the marvelous landscapes surrounding Preacher's Pond and Red River is tremendously soothing.<br>" +
        '<br> You have regained <strong>5 Stamina Points!</strong> ',
    );
    s.stampoints += 5;
    text(' ');
    if (t.gengirl !== undefined) {
      html('<br><br>');
      t.ran = random(1, 5);
      el('strong', {}, () => {
        show(t.gengirl, '_gengirl');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.ran === 1) {
          text("Wow… This place… It's… It's so magical.");
        }
        text(' ');
        if (t.ran === 2) {
          text('I think I wanna stay here for the rest of my life.');
        }
        text(' ');
        if (t.ran === 3) {
          text('Now this is as close as one can get to paradise.');
        }
        text(' ');
        if (t.ran === 4) {
          text('Oh look! Did you see that big thing moving in the water out there?');
        }
        text(' ');
        if (t.ran === 5) {
          text('Wow… By the Moons…');
        }
        text(' ');
      });
      t.talkother = true;
      html('<br><br>');
    }
    text(' ');
    if (t.genmerc !== undefined) {
      text(' ');
      if (t.genmerc !== undefined && t.gengirl !== undefined) {
        text(' ');
        el('strong', {}, () => {
          show(t.genmerc, '_genmerc');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (t.ran === 1) {
            text('It sure is…');
          }
          text(' ');
          if (t.ran === 2) {
            text("(Smiles) Me too. It's so beautiful… ");
          }
          text(' ');
          if (t.ran === 3) {
            text("I agree. This moonforsaken planet isn't so bad after all.");
          }
          text(' ');
          if (t.ran === 4) {
            text('Mmh… Yeah… This place is as dangerous as it is beautiful.');
          }
          text(' ');
          if (t.ran === 5) {
            text('(Smiles) Yeah, ');
            show(t.gengirl, '_gengirl');
            text(" … There's nothing else to say really. Absolutely fantastic.");
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
    }
    text(' ');
    addmins(12);
    text(' ');
    s.daycount += 2;
    text(' ');
    s.sawpond = true;
    text(' ');
  }
  text(' ');
  if (s.scaving === 10) {
    text(' ');
    if (s.adpos !== 1) {
      text(
        " You're standing outside an overgrown and apparently abandoned house, nestled in a thicket of young haal trees. ",
      );
      if (s.quest_ms === 5) {
        html(
          '<br><br>' +
            " This house is currently occupied by Miss Eliana Nichols, who's ready to enter your household when you have room. ",
        );
        t.ran = random(1, 4);
        html('<br><br><strong>Eliana:</strong>');
        el('em', {}, () => {
          text(' ');
          if (t.ran === 1) {
            text("You should've seen that spider earlier. Big as my head!");
          }
          text(' ');
          if (t.ran === 2) {
            text('Are you ready to take me in, Sir?');
          }
          text(' ');
          if (t.ran === 3) {
            text(
              "This place would be pretty nice if it wasn't for the fact that there're more holes than roofs above my head.",
            );
          }
          text(' ');
          if (t.ran === 4) {
            text(
              "How's things, Sir? I… I hope I'll not disappoint you if you decide to make me a part of your household. Know that I'll service you. In all possible ways. Free of charge this time (smile).",
            );
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 1 && s.adpos2 !== 2) {
      html(
        " You enter the small building, its rooms covered in heaps of debris, mold and destroyed furniture. Judging from some left-over paintings and toys, this small abode must've been home to a family before they abandoned it.  <br>" +
          '<br>',
      );
      if (t.gengirl !== undefined) {
        text(' ');
        t.ran = random(1, 3);
        text(' ');
        el('strong', {}, () => {
          show(t.gengirl, '_gengirl');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (t.ran === 1) {
            text('Oh, shit. Look at that nekker spider over there.');
          }
          text(' ');
          if (t.ran === 2) {
            text('So sad… Look at that painting. Mother, father, two girls, one baby… I wonder what happened tothem?');
          }
          text(' ');
          if (t.ran === 3) {
            text('I guess this place was cozy once. Like 70 years ago.');
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (s.shouseclear === undefined) {
        text(' ');
        if (t.ok === 1) {
          html('<br><br>');
        }
        text(
          ' There are several interesting pieces in here, for a scavenger – rusty circuit boards belonging to some form of radio transmitter, scrap metal, old clothes and a couple of hardened skins. ',
        );
      }
      text(' ');
    }
    text(' ');
    if (s.adpos2 === 2) {
      html(
        ' <strong> 12 C-Boards added to inventory!<br> 7 units of Cloth added to inventory!<br>' +
          ' 2 Skins added to inventory!<br> 4 units of Scrap metal added to Inventory!<br>' +
          ' 2 units of Merchandise added to Inventory! </strong> ',
      );
      s.take = 1;
      text(' ');
      s.cboards += 12;
      text(' ');
      s.cloth += 7;
      text(' ');
      s.skins += 2;
      text(' ');
      s.scrap += 4;
      text(' ');
      s.swag += 2;
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.scaving === 11) {
    text(' ');
    if (s.adpos === 0) {
      text(' ');
      if (s.barrow1 === undefined) {
        text(' ');
        s.barrow1 = random(0, 9);
        text(' ');
        s.barrow2 = random(0, 9);
        text(' ');
        s.barrow3 = random(0, 9);
        text(' ');
        s.barrow4 = random(0, 9);
        text(' ');
      }
      html(
        " You're standing outside Imogen's Barrow. Despite a name that suggests a burial mound from ancient times, it looks more like a heavily fortified bunker. <br>" +
          '<br>' +
          " Blocking your way is an impenetrable DuraSteel-forged door. Hundreds of small marks and holes dress the outer metal coating, looking like the sparkling night sky. You're obviously not the first adventurer contemplating on breaking into this fortress and uncover its secrets. <br>" +
          '<br>' +
          ' Rumors are that the Skyguard frequently stop by this place but no one really knows what goes on inside. ',
      );
    }
    text(' ');
    if (s.adpos === 1) {
      t.inspectdoor = true;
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
            if (
              s.string1 === s.barrow1 &&
              s.string2 === s.barrow2 &&
              s.string3 === s.barrow3 &&
              s.string4 === s.barrow4
            ) {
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
    if (s.adpos === 2) {
      text(' ');
      addmins(6);
      text(' ');
      s.daycount += 1;
      html(
        ' The reinforced door leads into a long passageway, its construction most likely dating back to the pre-Severance era. The walls are smooth and industrial, with rows of nanite lamps that are still glowing from the ceiling after all these years. <br>' +
          '<br>' +
          ' Farther ahead, a harsher light glows against the walls. Something is obviously burning or glowing deeper inside the tunnel. <br>' +
          '<br>' +
          ' The air carries a sharp, metallic smell; a combination of ozone, scorched circuitry and something unpleasantly similar to the residue left behind after a plasma rifle has been fired. ',
      );
      if (s.lootbarrow === undefined) {
        html(
          '<br><br>' +
            ' You can see large amounts of decommissioned hardware lying in many smaller alcoves along the corridor. <br>' +
            "<br> There's also a huge amount of ammo cases in one of the rooms. ",
        );
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 3) {
      html(
        " You make your way deeper into Imogen's Barrow, toward the fierce glow at its center. The closer you get, the stranger the air becomes; dry, metallic and tainted by a sharp chemical scent that scratches at the back of your throat. <br>" +
          '<br>' +
          ' Halfway there, you have to stop as the temperature suddenly rises with startling speed. What had felt like an almost pleasant warmth suddenly becomes oppressive; filling your lungs with heavy, scorching air. ',
      );
      if (t.genmerc !== undefined && t.genmerc !== 'Kateryna') {
        html('<br><br>');
        el('strong', {}, () => {
          show(t.genmerc, '_genmerc');
          text(':');
        });
        html(' <em>Seriously. We need to… Turn back… That… That thing is not safe.</em> ');
      }
      text(' ');
      if (t.kathere === true && s.quest_barrow === undefined) {
        html(
          '<br><br><strong>Kateryna:</strong> <em>' +
            "(Gasping) I remember now... We're standing inside the old Veltrox II fusion plant. It's an old SWG facility. Grandmother talked about this place several years ago. The reactor is unstable, and its plasma has been circulating in an elliptical pattern for more than 120 years. <br>" +
            '<br>' +
            ' (Short pause) You know, there may still be a way to stabilize the reactor and shut it down safely. If we can find an intact control station, perhaps we could bring the containment system back into balance long enough to initiate a proper shutdown. <br>' +
            '<br>' +
            ' And if we manage that... Well, the inner sections of this plant could be a veritable time capsule. No one has been able to reach them for decades, perhaps longer. There might be preserved equipment, old SWG records, reactor components... things that would be worth a fortune to the right people. </em>' +
            ' ',
        );
        s.quest_barrow = 1;
        text(' ');
        s.missiontake = true;
        text(' ');
      }
      text(' ');
      if (s.stampoints >= 5) {
        html('<br><br> Your <strong>Stamina Points (-3)</strong> has decreased! ');
        s.stampoints -= 3;
        text(' ');
      }
      text(' ');
      addmins(12);
      text(' ');
      s.daycount += 2;
      text(' ');
    }
    text(' ');
    if (s.adpos === 4) {
      text(' ');
      s.take = 1;
      html(
        ' <strong>42 C-boards added to Inventory!</strong><br><strong>' +
          '256 units of 30.06 ammunition added to Inventory!</strong><br><strong>' +
          '250 units of 9mm ammunition added to Inventory!</strong><br><strong>' +
          'x2 H.U.L.C. armor parts added to Inventory!</strong><br><br>',
      );
      if (t.genmerc !== undefined) {
        el('strong', {}, () => {
          show(t.genmerc, '_genmerc');
          text(':');
        });
        html(' <em>This is Skyguard stuff. Look at the cases.</em>');
      }
      text(' ');
      s.cboards += 42;
      text(' ');
      s.a306 += 256;
      text(' ');
      s.a9mm += 250;
      text(' ');
      s.ownhulcparts += 2;
      text(' ');
      addmins(12);
      text(' ');
      s.daycount += 2;
      text(' ');
      s.lootbarrow = 1;
      text(' ');
    }
    text('  ');
  }
  text(' ');
  if (s.scaving === 12) {
    html(
      " You're standing in a deserted caravan camp. It looks like it has been recently attacked by someone or something – there are trails of blood leading away into the forest, and you spot a dead horse a lying next to a broken wagon. <br>" +
        '<br>',
    );
    if (s.barrowspec1 === 1) {
      text(' The attackers were sloppy in their looting, however, as several valuable items have been left behind. ');
      if (t.gengirl !== undefined) {
        html('<br><br>');
        el('strong', {}, () => {
          show(t.gengirl, '_gengirl');
          text(':');
        });
        html(' <em>What the hell happened here?</em> ');
      }
      text(' ');
    }
    text(' ');
    if (s.barrowspec1 === 2) {
      html(
        ' <em><strong> 18 units of Cloth added to inventory.<br>' +
          ' 4 units of Scrap metal added to inventory.<br> 12 units of Merchandise added to inventory.<br>' +
          ' 1 C-board added to inventory. </strong></em> ',
      );
      s.take = 1;
      text(' ');
      s.cloth += 18;
      text(' ');
      s.scrap += 4;
      text(' ');
      s.swag += 12;
      text(' ');
      s.cboards += 1;
      text(' ');
      delete s.barrowspec1;
      text(' ');
    }
    text('  ');
  }
  text(' ');
  if (s.scaving === 14) {
    html(
      " You're stopped by a group heavily armed Skyguard soldiers as you try enter the bridge leading over to Emerald Island. <br>" +
        '<br>',
    );
    if (s.faction.ikaanos.control <= 4) {
      html(
        ' <strong>Captain:</strong> <em>' +
          "Sorry, Sir. We're only allowing people living in Em City to pass. I hope you understand. Times are dire.</em>" +
          '<br><br> You need at least <strong>10,000 Influence points</strong> to enter Emerald Island! ',
      );
    } else {
      html(' <strong>Guard:</strong> ');
      el('em', {}, () => {
        text('Sorry ');
        if (s.masterage <= 40) {
          text('lad');
        } else {
          text('old man');
        }
        text(', I don’t think you belong here. Do you have a permit? Haha, didn’t think so. Now, get lost!');
      });
      html('<br><br> You need at least <strong>1,500 Influence points</strong> to enter Emerald Island! ');
    }
    text(' ');
  }
  text(' ');
  if (s.scaving === 15) {
    text(' ');
    if (s.action === 0) {
      text(' ');
      t.pic = 1;
      html(
        " You're standing outside Haruto Pai's last known address – Williams Street. It's one of those half-ruined pre-Severance houses in central Docks that still act as a refuge for lower-class workers.  <br>" +
          '<br> This building has five apartment rooms. Two are deserted, one is burnt down and the other two ',
      );
      if (s.daycount >= 50 && s.daycount <= 190) {
        text(
          "seem to act as makeshift homes to a group of people. They're not here now – you guess they're probably working at the nearby Cyker Shipping Facility",
        );
      } else {
        text(
          'are occupied by a large group of people that seem to belong to the same family. They look at you suspiciously, with no intention to engage in any form of conversation',
        );
      }
      html(". <br><br> Someone has broken the lock on the door leading in to Mr. Pai's room.  ");
      if (t.genmerc !== undefined) {
        html('<br><br>');
        el('strong', {}, () => {
          show(t.genmerc, '_genmerc');
          text(':');
        });
        html(' <em>Look at that graffiti. This must be gang turf.</em> ');
        if (t.anselhere === true && t.genmerc !== 'Ansel') {
          html('<br><br><strong>Ansel:</strong> ');
          el('em', {}, () => {
            text("It's The Dockyard Punks. Look at that crooked sword. It's their symbol. ");
            if (s.dockpunks <= 8) {
              text("Or was. They're heavily decimated now (laughter).");
            }
          });
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.action >= 1) {
      text(' ');
      t.pic = 2;
      text(' ');
    }
    text(' ');
    if (s.action === 1) {
      text(
        " You enter Mr. Pai's apartment. It's just a single room with no toilet or kitchen. He probably tended to his daily needs and cooking out in the common yard.  ",
      );
      s.action = 2;
      text(' ');
    }
    text(' ');
    if (s.action === 3 && s.action1b !== true) {
      html(
        " You make a thorough search of Mr. Pai's old abode; behind the furniture, underneath the carpet and inside all his cupboards. <br>" +
          '<br>' +
          ' You find some old circuit boards and a decent batch of Merchandise that should have some value at the market.  <br>' +
          '<br> You also spot an interesting note tucked away behind the seat of a worn armchair. ',
      );
      s.action1b = true;
      text(' ');
    }
    text(' ');
    if (s.action2 === true && s.action2b !== true) {
      html(
        ' <strong><em> x4 C-boards added to Inventory!<br> x12 Merchandise added to Inventory!<br>' +
          ' x1 Tendstim combat injector added to Inventory! </em></strong> ',
      );
      s.cboards += 4;
      text(' ');
      s.swag += 12;
      text(' ');
      s.ownstima += 1;
      text(' ');
      s.action2b = true;
      text(' ');
    }
    text(' ');
    if (s.action3 === true && s.action3b !== true) {
      html(
        ' <strong>The date on the note is just three days ago.</strong><br><br>' +
          '<div class="written padd40side"> <center><strong>Dear Haruto</strong></center>' +
          " I've prepared the necessary materials for our departure. We have a long and dangerous trek ahead of us but I know that our new life in the Celior forest will be a pleasant rejuvenation. Let's put all this folly behind us. Do not let your thoughts linger on what they did to your son. You have avenged his death. He smiles at you from The Two Moons and will walk at your side for the rest of your days here on Raana. <br>" +
          '<br>' +
          ' The wagon will pick us up in the park opposite the Yidhra temple in one week. Meet me there. <br>' +
          '<br> Talika  </div><div class="blink_me"><center><strong>New Enemy POI added!</strong></center>' +
          '</div>',
      );
      s.oldmonk = 3;
      s.action3b = true;
    }
    text('  ');
  }
  text(' ');
  if (s.scaving === 16) {
    text(' ');
    if (s.action === 0) {
      html(' <strong>You:</strong> ');
      el('em', {}, () => {
        text('Mr. Haruto, ');
        if (s.crew >= 1) {
          text('we');
        } else {
          text('I');
        }
        text(' have no intentions to kill you. I understand that… this bounty involves your dead son in some way?');
      });
      html(
        '<br><div class="tex8px"><br></div>' +
          ' The elderly man lowers his katana and looks at you with sad eyes: <br><div class="tex8px"><br>' +
          '</div><em>' +
          'That is very true. (Long pause) I am wanted for killing a Skyguard policeman. A brute. A murderer himself. The policeman killed my son after he took a wrong turn in an alley. He saw something that these policemen did. To a woman. My son tried to save her. But they beat him to death for interfering with their pleasures.</em>' +
          '<br><div class="tex8px"><br></div> The woman suddenly says, in the same, thick Japanese accent: <br>' +
          '<div class="tex8px"><br></div><em>' +
          'Mr. Haruto is a very fine man. He has worked as a gardener since he was twelve years old. Always following the law. Please show mercy on him. We are heading for the jungles, to be swallowed by the forests of Raana. Forever. You will not see us again.</em>' +
          ' ',
      );
      s.oldmonk = 5;
      text(' ');
      s.action = 1;
      text(' ');
    }
    text(' ');
    if (s.action === 2) {
      html(
        ' <strong>You:</strong> <em>' +
          "If this is to end well, I'm gonna need a little somethin' from you that shows your gratitude.</em>" +
          '<br><div class="tex8px"><br></div> Mr. Haruto looks at you with tired eyes and says: <br>' +
          '<div class="tex8px"><br></div><em>' +
          'Of course, you can have all my dollars. I not need them no more. Now, we must go. Excuse me. And thank you for not attacking us.</em>' +
          '<br><div class="tex8px"><br></div>',
      );
      s.take = 1;
      html('<em><strong>354 dollars added to Inventory!</strong></em> ');
      s.cash += 354;
      text(' ');
    }
    text(' ');
    if (s.action === 3) {
      html(
        ' <strong>You:</strong> <em>' +
          "Best of luck to you. You'll be in my prayers. Now, hurry. This place is not safe. Many bounty hunters are looking for you.</em>" +
          '<br><div class="tex8px"><br></div> Mr. Haruto smiles at you and says: <br><div class="tex8px"><br>' +
          '</div><em>' +
          'I have hidden something in a tree trunk over there. Next to our tent. We will not need it. Take it as a sign of our gratitude.</em>' +
          ' ',
      );
    }
    text(' ');
    if (s.action === 4) {
      html(
        ' Tucked away inside the hollow tree pointed out by Mr. Haruto, you find five gold ingots, neatly polished and bound in a discrete leather casing. <br>' +
          '<div class="tex8px"><br></div><em><strong>5 units of Gold added to Inventory!</strong></em> ',
      );
      s.gold += 5;
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.scaving === 17) {
    text(' ');
    t.ran = random(1, 5);
    text(' ');
    t.ran2 = random(1, 3);
    text(' ');
    t.mani = true;
    text(' ');
    include('DiceRolls');
    text(' ');
    s.chance = s.manipulate;
    text(' ');
    s.chance -= s.skillroll;
    text(' ');
    if (s.credit >= 1000) {
      s.chance += 20;
    }
    text(' ');
    if (s.arenascore >= 40) {
      s.chance += 40;
    }
    text(' ');
    if (s.crew >= 2) {
      s.chance += 15;
    }
    text(' ');
    if (s.crew >= 4) {
      s.chance += 25;
    }
    text(' ');
    if (t.aydenhere === true) {
      s.chance += 100;
    }
    html(' <strong>You:</strong> ');
    el('em', {}, () => {
      text(' ');
      if (t.ran === 1) {
        text("Hey, Avery. I've heard you've been harrassin' one of my girls. Stay the hell away from her, you hear?");
      }
      text(' ');
      if (t.ran === 2) {
        text(
          "Oh, it smells here. Did Mr. Robert crawl into your ass and died? I've come to talk to you, Avery. Stay away from my girls. Is that understood? Especially that blond one I know you want to snatch for some reason.",
        );
      }
      text(' ');
      if (t.ran === 3) {
        text("Hey, Avery. You've been bugging one of my girls. Don’t do that again, okay?");
      }
      text(' ');
      if (t.ran === 4) {
        text("Avery! Stay the hell away from my girl, you hear? She's way outta your league. ");
      }
      text(' ');
      if (t.ran === 5) {
        text(
          "Hey, Avery. I heard you've been messing with my girl. Lovisa's way outta your league. If I hear that you've laid those smelly old hands on her again, I'll chop them off. Okay?",
        );
      }
      text(' ');
    });
    html('<br><br>');
    if (t.aydenhere === true) {
      html(
        ' The presence of Ayden adds a sizeable bonus to your skill roll. <br><br><strong>Ayden: </strong>' +
          "<em>You heard the man. There's not gonna be any more trouble here. Understood?</em><br><br>",
      );
    }
    text(' ');
    if (s.chance >= 1) {
      text(' ');
      include('Success');
      html('<br><br><strong>Lucas: </strong>');
      el('em', {}, () => {
        text(' ');
        if (s.arenascore >= 40) {
          text(" Oooh… I… I didn't know she belonged to one of the arena champions. Sorry, Mr. ");
          show(s.pcLastName, '$pcLastName');
          text(". I'm sorry… I… I'll stay away from her. I promise! ");
        } else {
          text(' ');
          if (t.ran2 === 1) {
            text(
              "Ehm… I didn’t know she belonged to such an… esteemed person. Okay. I get your point. I'll keep away from now on.",
            );
          }
          text(' ');
          if (t.ran2 === 2) {
            text(
              "Jikes, I didn’t know the little bitch was so important. She's probably lousy in bed anyway. You can have her.",
            );
          }
          text(' ');
          if (t.ran2 === 3) {
            text("Okay, okay… I don’t want her anyway. She's too obnoxious for me. You can have her!");
          }
          text(' ');
          if (t.aydenhere === true) {
            html(
              '<br><br>' +
                "And I'm really sorry, Mister Rhoades. I never meant to involve myself with your friends in this way. Won't happen again!",
            );
          }
          text(' ');
        }
        text(' ');
      });
      html(
        '<br><br><em><strong>"The Sugar Daddy" resolved!</strong></em><br><br> Lovisa\'s <strong>' +
          'Happiness (+4), Respect (+2)</strong> and <strong>Affection (+5)</strong>' +
          ' toward you have increased! ',
      );
      s.quest_lovbull = 2;
      text(' ');
    }
    text(' ');
    if (s.chance <= 0) {
      text(' ');
      include('Fail');
      html('<br><br><strong>Lucas: </strong>');
      el('em', {}, () => {
        text(' ');
        if (t.ran2 === 1) {
          text(
            "Get lost asshole. I don’t know what you're talkin' about. I'll call the Skyguard if you keep bugging me!",
          );
        }
        text(' ');
        if (t.ran2 === 2) {
          text(
            "Haha, that sweet blonde thing. I'm gonna have her permanently placed between my legs one day. I consider her mine after Mr. Robert failed to pay me for that last year I worked for him.",
          );
        }
        text(' ');
        if (t.ran2 === 3) {
          text("She's mine by right! Mr. Robert owes me over 2,000 Raanic dollars! Get lost, loser.");
        }
        text(' ');
        if (t.ran2 === 4) {
          text("Haha, fucking loser. I'm one head taller than you. Get lost.");
        }
        text(' ');
        if (t.ran2 === 5) {
          text(
            "That little bitch is mine. Mr. Robert failed to pay me my salary. Now I'm just taking back my dollars. I'm gonna have her serve me for a couple of years before I sell her to the Mastersphere. All trained and ready.",
          );
        }
        text(' ');
      });
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.scaving === 18) {
    text(' ');
    if (s.adpos === 0) {
      html(
        " You're standing in a clearing somewhere in Raven Woods.<br><br>" +
          " You can see the rooftops of Crow's Ends sleepy neighborhoods from here. ",
      );
      if (s.weatherroll <= 4) {
        text(
          "The drumming of the rain on the leaves above you create an almost meditative sound that's very relaxing.",
        );
      } else {
        text('The sounds of chirping birds and rustling leaves are very relaxing.');
      }
      text(' ');
      if (s.girlid === 6 || s.avIn_girlid === 6) {
        html(
          '<br><br><strong>Michelle:</strong><em>' +
            ' The box should be buried underneath those stones over there. Let me do the digging, Master.</em> ',
        );
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 1) {
      text(' ');
      if (s.adpos2 === 1) {
        html(
          ' <strong>You:</strong> <em>' +
            'Michelle, this is a trial for you. Excavating your old past. Breaking promises that your old self created. Dig. Dig hard. And do it naked.</em>' +
            '<br><br> Michelle looks at you with empty eyes and says: <br><br>',
        );
        el('em', {}, () => {
          if (s.weatherroll <= 4) {
            text("Of course… It's very cold in the rain. This will be… my final test. Thanks, Master.");
          } else {
            text("I… I understand. I'll strip. Immediately.");
          }
        });
        html(
          '<br><br>' +
            ' Your obedient slave stands naked after less than 30 seconds and begins digging her way through the dirt with a shovel she brought from your yard. <br>' +
            '<br>' +
            ' Michelle unearths a wooden box after five minutes, and presents it to you looking both proud and exhausted. The box contains eight <strong>' +
            "golden ingots</strong> that you know you'll be able to sell for a hefty price at the market. ",
        );
        s.adpos3 = 1;
        text(' ');
      } else {
        html(
          ' <strong>You:</strong> <em>Alright, dig. And tell me if you need any help.</em><br><br>' +
            ' Your slave takes a shovel she brought from your yard and unearths a wooden box after just five minutes have passed. She presents it to you with a proud look in her face.  <br>' +
            "<br><strong>Michelle:</strong> <em>Here it is, Master... And it's yours.</em><br><br>" +
            " The box contains eight golden ingots that you know you'll be able to sell for a hefty price at the market. ",
        );
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 2) {
      html(' <strong><em>8 units of Gold added to Inventory!</em></strong>');
      s.gold += 8;
      html('<br><br><strong>You:</strong> ');
      el('em', {}, () => {
        text("Excellent. These'll help strengthening our household. ");
        if (s.adpos3 !== 1) {
          text('Good work, Michelle.');
        } else {
          text("You're a really good slave, Michelle. I might reward you with my cock when we return.");
        }
      });
      html('<br><br> Michelle gives you a submissive look and says: <br><br>');
      el('em', {}, () => {
        text(' ');
        if (s.adpos3 !== 1) {
          text('Thank you, ');
          show(s.callname, '$callname');
          text(". I'm very happy to help.");
        } else {
          text('Of… Of course, ');
          show(s.callname, '$callname');
          text('. It would be an honor. If you think I deserve taking your manhood.');
        }
        text(' ');
      });
      text(' ');
      s.quest_thedig = 3;
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.scaving === 19) {
    text(' ');
    addhours(1);
    text(' ');
    s.daycount += 10;
    html(
      " The ferry takes you through a mosquito-infected marshland that is mostly unoccupied, except by an estranged fishing boat here and there, and an occasional hunter's cottage. <br>" +
        '<br>' +
        ' After approximately one hour of travelling, a smaller, partly wood-covered island appears, crowned by a large house that you can just spot above the treetops. <br>' +
        '<br><strong>Gulnar:</strong> <em>' +
        "Alright Sir, here she is. Avonmore. We'll be around doin' some fishing. Take your time and just holler us when ya wanna go back. This here boat will be within shoutin' distance.</em>" +
        ' ',
    );
  }
  text(' ');
  if (s.scaving === 20) {
    text(' ');
    t.ran = random(1, 3);
    text(' ');
    if (s.adpos === 0) {
      text(' ');
      s.dooropen2 = true;
      text(
        " After explaining your business to the desk clerk, you're escorted through the reinforced doors of Hamilton Jail. Deep gouges still scar the metal from a botched rescue attempt several years ago, when a band of raiders tried to free their self-proclaimed king. ",
      );
      if (t.anselhere === true && s.broway === undefined) {
        html(
          '<br><br>' +
            ' Ansel removes one of his gloves and runs his fingers along a particularly deep gash in the steel. <br>' +
            '<br><strong>Ansel:</strong> <em>' +
            "I remember this. The whole city was on edge for weeks afterward. Half-drunk raiders charging a prison sounded ridiculous at the time, but they nearly pulled it off. (Laughs) That's why you should never put too much faith in the authorities. When things really go to hell, you're the one who'll have to protect yourself. Good thing we've got that mansion of yours, brother. Strong walls, a good position. Yeah, that's how I like it.</em>" +
            '  ',
        );
      }
      html(
        '<br><br>' +
          " There's a brawny man in his fifties standing behind an old haalwood counter at the far end of the corridor. You also spot at least three other men, all dressed in Skyguard protective gear, moving quickly between rooms on various errands. <br>" +
          '<br>' +
          ' While the Skyguard officers only bear the markings of simple privates, the middle-aged man in front of you proudly wears the golden insignia of the <em>' +
          'Head Jailor</em>. He is clearly the one in charge here. <br><br><strong>Jailor:</strong>',
      );
      el('em', {}, () => {
        text(' ');
        if (s.broway === undefined) {
          text(' ');
          if (t.ran === 1) {
            text('(Nods) State your business.');
          }
          text(' ');
          if (t.ran === 2) {
            text('What brings you to my jail?');
          }
          text(' ');
          if (t.ran === 3) {
            text("What's your business here?");
          }
          text(' ');
          if (s.arenascore >= 60 && s.credit <= 24999) {
            text('Oh, sorry. I didn’t notice you, Mr. ');
            show(s.pcLastName, '$pcLastName');
            text('. That last fight at the arena was great, by the way. How can I be of service?');
          }
          text(' ');
          if (s.credit >= 25000) {
            text(' Oh, sorry, Sir. I didn’t notice it was you, ');
            show(s.mctitle, '$mctitle');
            text('. How can I be of service? ');
          }
          text(' ');
        } else {
          text(' ');
          if (t.ran === 1) {
            text('Back again, are we?');
          }
          text(' ');
          if (t.ran === 2) {
            text('Are you ready to pick her up?');
          }
          text(' ');
          if (t.ran === 3) {
            text('That girl really needs to get some sunlight. How long do you want us to keep her?');
          }
          text(' ');
        }
        text(' ');
      });
      text(' ');
    }
    text(' ');
    if (s.adpos === 1) {
      text(' ');
      if (s.broway === undefined) {
        html(' <strong>You:</strong> ');
        el('em', {}, () => {
          text('I have a girl to pick up. A runaway slave. Where can I find her? She should stand as property to the ');
          show(s.pcLastName, '$pcLastName');
          text(' family. She used to belong to my brother, Joseph ');
          show(s.pcLastName, '$pcLastName');
          text('.');
        });
        html(
          '<br><div class="tex10px"><br></div>' +
            ' You hand over the letter with the printed slave ID. The jailor looks through it with tired eyes before responding: <br>' +
            '<div class="tex10px"><br></div><em>' +
            'Aye. I think I know who you mean. That sweet little thing down in room six. Do you know what she goes by? She refuses to tell us her name.</em>' +
            '<br><div class="tex10px"><br></div>',
        );
        if (s.broname === undefined) {
          s.booktrain = true;
          el('div', { class: 'ulsmall padd70right' }, () => {
            el('div', { class: 'row' }, () => {
              el('div', { class: 'resholder' }, () => {
                link('Avelin', 'Scaving', () => {
                  s.broname = 'Avelin';
                });
              });
              el('div', { class: 'resholder' }, () => {
                link('Emily', 'Scaving', () => {
                  s.broname = 'Emily';
                });
              });
              el('div', { class: 'resholder' }, () => {
                link('Olivia', 'Scaving', () => {
                  s.broname = 'Olivia';
                });
              });
            });
            el('div', { class: 'row' }, () => {
              el('div', { class: 'resholder' }, () => {
                link('Alaria', 'Scaving', () => {
                  s.broname = 'Alaria';
                });
              });
              el('div', { class: 'resholder' }, () => {
                link('Valeria', 'Scaving', () => {
                  s.broname = 'Valeria';
                });
              });
              el('div', { class: 'resholder' }, () => {
                link('Eloise', 'Scaving', () => {
                  s.broname = 'Eloise';
                });
              });
            });
            el('div', { class: 'row' }, () => {
              el('div', { class: 'resholder' }, () => {
                link('Arya', 'Scaving', () => {
                  s.broname = 'Arya';
                });
              });
              el('div', { class: 'resholder' }, () => {
                link('Alice', 'Scaving', () => {
                  s.broname = 'Alice';
                });
              });
              el('div', { class: 'resholder' }, () => {
                link('Zahira', 'Scaving', () => {
                  s.broname = 'Zahira';
                });
              });
            });
          });
        } else {
          html(' <strong>You:</strong> ');
          el('em', {}, () => {
            text('Yeah. I think I remember. Her name is ');
            show(s.broname, '$broname');
            text('.');
          });
          html('<br><br><strong>Jailor:</strong>');
          el('em', {}, () => {
            text(' ');
            show(s.broname, '$broname');
            text("? Never would've guessed. Alright, this way.");
          });
          text(' ');
        }
        text(' ');
      } else {
        html(
          ' <strong>You:</strong> <em>Take me to her.</em><br><br><strong>Jailor:</strong> <em>' +
            "Alright. Good. We'll soon have to take out some interest on that holder's fee. And by interest, I'm not talking about money. … (Wink)</em>" +
            ' ',
        );
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 2) {
      html(
        " You're taken down a narrow stone corridor that leads to the holding cells in the basement. There, in a small room, you spot a destitute girl, dressed in nothing but simple underwear.  <br>" +
          '<br>' +
          " The jailor opens the cell door, causing the girl to jump up on her feet as if she's expecting an ambush. She looks up at you with suspicious eyes as you step into her temporary abode. <br>" +
          '<br><strong>Jailor:</strong> <em>' +
          "Here she is. The girl's been down here for some time now. Almost dead when we found her in a ruin in Marston Swamps. Looked like a skeleton. But we've been feeding her, so she's in a much better state now than just a couple of weeks ago. Alright, miss, it's your lucky day. We found your owner. Get out of the cell.</em>" +
          '<br><br>' +
          " The girl immediately obeys the jailor's command. Keeping her eyes lowered to the floor, she approaches you with a submissive posture. ",
      );
    }
    text(' ');
    if (s.adpos === 3) {
      html(' <strong>You:</strong> ');
      el('em', {}, () => {
        text(
          "I don’t think we've been properly introduced. The officers here told me that you belonged to my brother before he went missing. Joseph ",
        );
        show(s.pcLastName, '$pcLastName');
        html(
          ". Does that name ring a bell? … Unfortunately, me and old Joe haven't kept in touch very well these past years, due to various circumstances. And now he's… missing.  <br>" +
            '<br> So… Where do you fit in all of this? ',
        );
      });
      html('<br><br>');
      el('strong', {}, () => {
        show(s.broname, '$broname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text('(Clears her throat) Yes, of course, Sir. Mr. ');
        show(s.pcLastName, '$pcLastName');
        text(
          ". Actually, I… I think I remember your face. You've visited my Master. But it must've been several years ago. Oh, sorry… Where are my manners… I'm ",
        );
        show(s.broname, '$broname');
        html(
          '. That girl from the orphanage. Your brother acquired me when Mrs. Ardbegger sold off all the older girls after she took over the place. She sent me to that… that mansion in Redhaven several years ago and… <br>' +
            '<br>',
        );
        if (s.broway === undefined) {
          html('<center><strong><em>How did your brother treat his slaves?</em></strong></center>');
        } else {
          text(' ');
          if (s.broway === 1) {
            text(
              "And… there began the best years of my life. I owe your brother… your family… a lot, and I'm ready to serve you again, if you'd like me back. I have nowhere else to go.",
            );
          }
          text(' ');
          if (s.broway === 2) {
            text(
              "And… Started serving with your brother. He was a respectable man and I did what was expected from a girl of my status. I'm ready to enter your household again, if you have room for me. ",
            );
          }
          text(' ');
          if (s.broway === 3) {
            text(
              "And… He taught me how to be a good, obedient slave from day one. And now… I'm… I'm ready to enter your household again, Sir, hoping that my training will come to use (shivering voice).",
            );
          }
          text(' ');
        }
        text(' ');
      });
      text(' ');
    }
    text(' ');
    if (s.adpos === 4) {
      html(' <strong>You: </strong>');
      el('em', {}, () => {
        text('I understand. So… ');
        show(s.broname, '$broname');
        text("… What did my brother teach you? What did he use you for? What's your focus?");
      });
      html('<br><br>');
    }
    text(' ');
    if (s.adpos === 5) {
      text(' ');
      el('strong', {}, () => {
        show(s.broname, '$broname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (s.broway === 1) {
          text(' ');
          if (s.action2 === true) {
            text(
              'Oh… Well… My beloved Master kept me at his home, mostly. I learned how to tend to a kitchen, cook a decent meal and cater his guests. I have to say that I developed a rather good eye at noticing things that were off… I added Opulence as he called it… ',
            );
            s.broway = 11;
            text(' ');
          }
          text(' ');
          if (s.action3 === true) {
            html(
              'Oh… Ehm, well, even if he loved me as a father did, he knew that Raana was a dangerous world and that I had to learn how to defend myself. I was… 15 when I arrived at his home, but that didn’t stop him from not showing the same toughness you would against a real opponent. Well, almost… <br>' +
                '<br>' +
                " We spent many hours doing combat sessions under that old oak tree outside, in the rain, through the monsoons and under the scorching sun. But it toughened me. And maybe that's why I survived after Joseph left us. ",
            );
            s.broway = 12;
            text(' ');
          }
          text(' ');
          if (s.action4 === true) {
            text(
              'Well… Papa… I mean, Master, assigned me at the Academy two days after arriving at his household. I spent one year with Academics before focusing on Science. And I learned so much about the world. And about our old home. Earth. He groomed me for a professorship, but we never got that far, unfortunately. ',
            );
            s.broway = 13;
            text(' ');
          }
          text(' ');
          if (s.action5 === true) {
            text('Daddy, he was… so kind… Oh, I mean… Master ');
            show(s.pcLastName, '$pcLastName');
            html(
              '. He used to take me out on dinner dates, showing me off at the Golden Dragon, giving me sweets. Life was like a dream. <br>' +
                '<br>' +
                " Then, after some time had passed, he grew tired of his bed maid, Sara, and… demoted her to the kitchen. I'd just finished a long course at the Academy and done some work at various vendors, getting the know-how of how society worked outside the orphanage. <br>" +
                '<br>' +
                ' Then, one night, he invited me to this fancy candlelit dinner in his bedroom and…. Introduced me to… my future full-time assignment as his sexual partner. He took my virginity that evening… But… But he was so kind, and carful… I actually came that night, which is unusual for a first-timer. A couple of years passed, and he show me a world of… pleasure that was submissive and dominant, but also loving and happy. <br>' +
                '<br> Sorry for all the details, but Master ',
            );
            show(s.pcLastName, '$pcLastName');
            text(' taught me to be frank. ');
            s.broway = 14;
            text(' ');
          }
          text(' ');
          if (s.action6 === true) {
            text(
              "Hmm… Well, a lot of things, really… But Master knew that to survive in this world, you had to learn how to live in it. We, ehm, spent many weeks in the outskirts, fishin', hunting. Mostly north of Darkmere and on the other side of Red River. We had so much fun… He was… Amazing. Too bad he's gone. ",
            );
            s.broway = 15;
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.broway === 2) {
          text(' ');
          if (s.action2 === true) {
            html(
              'Oh… Well… He did to me what most masters do to their slaves. He locked me inside his household and instructed me in the chores a slave should learn – cleaning, washing clothes, cooking food. <br>' +
                '<br>' +
                "Sara served as his bed maid, but I joined her after some time… But that wasn’t my main task, fortunately. (Awkward silence) Not that your brother couldn't perform his manly tasks. On the contrary… He was a very well-equipped and active man, in all regards.",
            );
            s.broway = 21;
            text(' ');
          }
          text(' ');
          if (s.action3 === true) {
            html(
              'Oh… Ehm… Well, he made his intentions clear right from the start. A minute after I walked through that gate and greeted him, he threw off his fancy shirt and handed me a stick. <br>' +
                '<br>' +
                ' Then we battled for over two hours before I couldn’t take it anymore. I had so many bruises, and I remember I cried from pain that whole night. Fortunately, Sara, his bed maid, tended to my wounds with a stimmer, so I was up on my feet the other day and continued my lessons. <br>' +
                '<br>',
            );
            s.broway = 22;
            text(
              ' Two years later, I was a decent melee fighter and followed him on treks out in the wilderness, where we fought many feral wrools and bandits. I consider myself a great wingman… Or winggirl, if you want to use me for the same purpose.   ',
            );
          }
          text(' ');
          if (s.action4 === true) {
            html(
              'Hmm… Oh, well, Sir… Let me tell you this. The minute after I arrived to his house in Redhaven, your brother placed me underneath that old oak tree and questioned me on various academical subjects.  <br>' +
                '<br>',
            );
            s.broway = 23;
            html(
              ' He made his intentions clear right away – I was to study at the Academy for a couple of years, to learn the ways of Science and History. His bed maid, Sara, kept him busy at home, but I was soon to join her, he said, and learn about other slave chores as well. <br>' +
                '<br>' +
                ' So to answer your question – my focus is broad, reaching all the way from Earthly history to the detailed anatomy of the male reproductive organ.',
            );
          }
          text(' ');
          if (s.action5 === true) {
            html(
              'Oh… (blush) I… I don’t know if you want to hear all the details but… Fortunately for me, his bed maid Sara satisfied his burning desires for quite some time, but eventually I had to join her as his… as his fuck toy.<br>' +
                '<br>' +
                ' You want me to tell you more? Well… Okay. Ehm, let me just say that I know how to pleasure both a man and a woman, and I have no prudency concerning any sexual tastes or… positions. Your brother was a tough man to satisfy, and he really pushed us girls… To physical limits I never knew I had. ',
            );
            s.broway = 24;
          }
          text(' ');
          if (s.action6 === true) {
            html(
              'Oh… My focus? Well, I don’t know if you could call it a focus, Sir, but he took me out on adventures, fishing trips and hunting sessions almost right away. I learned how to skin a beast, pull out fish and find my way through a dense forest. <br>' +
                '<br>' +
                ' He also allowed me to tend to his garden, and later on, of course, as a slave should, also satisfy him sexually, after he grew tired of Sara, his primary bed maid. I hope that answers your question, Sir. ',
            );
            s.broway = 25;
          }
          text(' ');
        }
        text(' ');
        if (s.broway === 3) {
          text(' ');
          if (s.action2 === true) {
            html(
              "Oh… I… I'm an excellent household maid, Sir. Your brother taught me that. His cane was always there, ready to correct me if I missed a spot or did something that didn’t please him. He… He collected error points throughout the day and… And at night, he… He bound us by that old oak tree outside and gave us as many lashes as there were error points on his paper. It could be five… It could be 15. On a bad day, it could be over 30. <br>" +
                '<br>' +
                " So… To answer your question, I am a perfectionist, and Ikaanos' most well-drilled maid. Thanks to the… the kind Mr. ",
            );
            show(s.pcLastName, '$pcLastName');
            text('. ');
            s.broway = 31;
            text('  ');
          }
          text(' ');
          if (s.action3 === true) {
            html(
              "Ah… Do you… Do you wonder about to my scars? Well, those speak the truth about what your dear brother did to me. I was barely 15 years old, but… that didn’t stop him from introducing me to his… peculiar way of training slaves. I experienced things… Things that… that no girls should ever have to endure. And I'm not talking about strictly sexual abuse here. No… It was… In some ways… much worse than that. <br>" +
                '<br>',
            );
            s.broway = 32;
            html(
              ' He drilled me in the arts of combat and pain control – under the scorching sun and during those monsoon days when you almost drowned if you take a deep breath outside. It was hell. But I survived, and I became stronger. <br>' +
                '<br>' +
                " Master said that he wanted me to be a maiden of steel, a fierce warrioress that would serve his name in the arena and protect his flanks when we did adventures. I was actually about to enroll at the arena before he went missing. But I've still seen my share of fighting. I've fought hundreds of battles all the way from Darkmere down to the dark alleys of Raikan. I am that maiden of steel he trained me to be, even if my small size would suggest something different.  ",
            );
          }
          text(' ');
          if (s.action4 === true) {
            text(
              "Oh… Ehm, well, that's a long story. Apart from using me as his bed slave after he grew tired of Sara, the older girl, Mr. ",
            );
            show(s.pcLastName, '$pcLastName');
            text(
              " decided to drill me in the Academical subjects. He was an intemperate Master who punished me if I said something wrong or didn’t soak up knowledge fast enough. I spent many naked days besides his desk, struggling with both the disgrace of nudity in front of a much older man, but also with tiresome books about Earth's history and Raanic geography. ",
            );
            s.broway = 33;
            html(
              '<br><br>' +
                " A couple of years later, when I was 18, I served him both as a money-generating homeschooling teacher at a nobleman's household during the day, and as his fuck toy at night. <br>" +
                "<br> That's… my whole life's story. That's the great book of ",
            );
            show(s.broname, '$broname');
            text(' (fake smile). ');
          }
          text(' ');
          if (s.action5 === true) {
            html(
              'Wh… What he used me for? (Long pause) What else should a slave do than to serve her Master sexually? I don’t remember any details, or when he started to train me… It was after some time, when he grew tired of his older slave, Sara.<br>' +
                '<br>' +
                ' The days were… All the same. I woke up in his bed, cleaned his cock with my tongue for a couple of hours, gave him a blowjob down in his office. Sara made lunch… After lunch, he usually told me to go down on Sara, before he was hard and ready again. The nights were foggy, filled with rough sex and unending orgasms, both for me, Sara, and for our beloved Master. He was a rough man, but knew the art of sex in ways that belong to legends.  <br>' +
                '<br>',
            );
            s.broway = 34;
            text(' I am trained and obedient, Sir. Ready to… continue with my duties for the ');
            show(s.pcLastName, '$pcLastName');
            text(' household. ');
          }
          text(' ');
          if (s.action6 === true) {
            html(
              'What my… Focus is? Well, serving my Master. But… I think I understand what you mean. I was his… tent slave. I never slept inside. I was drilled to be his hunting partner, fishnet layer, forager and wilderness fuck toy.  <br>' +
                '<br>',
            );
            s.broway = 35;
            text(
              ' He drilled me through cold nights, wet days and scorching heatwaves, to prepare me for the life of a scavenger. But… He disappeared by the time I was considered to be useful, so… Anyway, here I am… Ready to… retake my role. I don’t have much choice, really.  ',
            );
          }
          text(' ');
        }
        text(' ');
      });
      text(' ');
      if (t.okadd === true) {
        text(' ');
      } else {
        html('<center><strong>Your household is full! You cannot take in more slaves right now!</strong></center>');
        t.noslave = true;
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 8) {
      text(' ');
      t.ran = random(1, 3);
      text(' ');
      if (s.broway === 34) {
        t.ran += 1;
      }
      text(' ');
      el('strong', {}, () => {
        show(s.broname, '$broname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.ran === 1) {
          text('Have you returned for me, Sir?');
        }
        text(' ');
        if (t.ran === 2) {
          text('This place is so cold… Please, Sir, do you have a home for me?');
        }
        text(' ');
        if (t.ran === 3) {
          text('Are you here to collect me, Master?');
        }
        text(' ');
        if (t.ran === 4) {
          text("I'm ready to continue my carnal duties, Master. Shall we go? Are you here for me?");
        }
        text(' ');
      });
      text(' ');
    }
    text(' ');
    if (s.adpos === 9) {
      html(
        " <strong>You:</strong> <em>I don’t have room for you right now, but I'll pick you up later.</em><br>" + '<br>',
      );
      el('strong', {}, () => {
        show(s.broname, '$broname');
        text(':');
      });
      html(" <em>Oh, I understand, Sir. I'll be waiting here.</em> ");
    }
    text(' ');
    if (s.adpos === 10) {
      text(' ');
      s.cash -= 150;
      text(' ');
      t.girlname = s.broname;
      text(' ');
      t.last = 'Dunham';
      text(' ');
      t.call = 14;
      text(' ');
      include('IncludeSlave');
      text(' ');
      t.out20 = true;
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.scaving === 21) {
    html(
      ' The motorized sailboat takes you up north, through the marshes of Darkmere, and cuts into the wetland just south of the hilly regions that separate Prometheus Lake from the Ikaanian basin. <br>' +
        '<br>' +
        " It's a remote area, mostly covered in a thick temperate rainforest that's unbelievably moist. The Corazon gorge is also home to several pre-Severance ruins and an infamous prison camp. <br>" +
        '<br>',
    );
    if (s.quest_aria === 3) {
      html(
        ' <strong>Aria: </strong><em>' +
          'Alright. According to my intel, the camp lies about five hundred yards north of an old hunting camp. That area should be right after that bend over there… So, we better prepare ourselves.</em>' +
          '<br><br>',
      );
      if (s.merc1state >= 1) {
        el('strong', {}, () => {
          show(s.merc1, '$merc1');
          text(':');
        });
      } else {
        html('<strong>You:</strong>');
      }
      html(
        ' <em>And how trustworthy is this intel of yours?</em><br><br><strong>Aria:</strong> <em>' +
          "I had a loyalist in the Mastersphere. That's why we were able to attack it in the first place. I really trust her… or him! I won't mention any names. Anyway, that loyalist provided me with information during my incarceration. That included the whereabouts of other surviving members of my group.</em>" +
          ' ',
      );
      if (t.rebhere === true && t.rebwill >= 10) {
        html(
          '<br><br><strong>Rebecca:</strong> <em>' +
            "Man, I'm just happy to be back in my old raider shoes again. I'm gonna shine tonight!</em> ",
        );
        t.rebto = true;
        text(' ');
      }
      html('<br><br>');
      if (t.rebto === true) {
        html('<strong>Aria:</strong>');
      }
      html(
        ' <em>' +
          "Hey! There it is. Boatsman Gulnar! We'll get off at that bridge over there! And cut the engine. We're moving in quietly.</em>" +
          "<br><br><strong>Gulnar:</strong> <em>Alrighty, little Miss. You're the boss today.</em> ",
      );
    }
    text(' ');
    if (s.quest_aria === 4) {
      html(
        ' <strong>Aria:</strong> <em>' +
          "Alright. We're resupplied and in a better shape than before. Let's try this again. Never give up, soldiers! The Mastersphere can bleed too!</em>" +
          ' ',
      );
    }
    text(' ');
    addhours(4);
    text(' ');
    s.daycount += 40;
    text(' ');
  }
  text(' ');
  if (s.scaving === 22) {
    text(' ');
    if (s.adpos !== 1) {
      text(
        " In a particulary marshy glade, you stumble upon the remains of a large beast – probably a Charuck or a Devor Dragon. The skeleton lies half-sunken in the mire, and partially healed claw marks on the head tell of the monster's brutal fight against other predators during its lifetime.   ",
      );
      if (s.coraloot1 !== undefined) {
        html(
          '<br><br>' +
            ' You spot several shiny objects sticking up inside its belly, protected by a thick grove of stone-hard ribs. You could probably sell some of that stuff on the market, or bring them home to your crafting bench. ',
        );
      }
      text(' ');
    } else {
      html(
        ' You wade out in the swampy waters and look through the remains. <br><br><strong>' +
          ' 15 units of Scrap Metal added to Inventory!<br> 22 units of Merchandise added to Inventory!<br>' +
          ' 2 units of DuraSteel added to Inventory! </strong> ',
      );
      delete s.coraloot1;
      text(' ');
      s.scrap += 15;
      text(' ');
      s.swag += 22;
      text(' ');
      s.durasteel += 2;
      text(' ');
      s.take = 1;
      text(' ');
    }
    text(' ');
    addmins(6);
    text(' ');
    s.daycount += 1;
    text(' ');
  }
  text(' ');
  if (s.scaving === 23) {
    text(' ');
    if (s.adpos === 0) {
      text(' ');
      if (s.coraloot2 !== 2) {
        text(
          " You're standing outside a mossy stone building with an impressive entrance. It's involved in fruitless fight against nature – only a few decades remain before this structure will tumble down and join the other rocks on the forest floor.  ",
        );
      }
      text(' ');
      if (s.coraloot2 === 2) {
        text(' ');
        s.adpos = 1;
        text(' ');
      }
      text(' ');
      if (s.coraloot2 === undefined) {
        html("<br><br> You've already looted this place. There's nothing left of value inside. ");
      }
      text(' ');
      if (s.corafirst === 1 && t.gengirl !== undefined) {
        t.corahouse = true;
        html('<br><br>');
        include('SlaveSay');
        text(' ');
        delete s.corafirst;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 1) {
      text(' ');
      if (s.coraloot2 === 2) {
        text(
          ' You have returned to the clearing that’s guarded by a ferocious Charuck. The creature is close by, moving aimlessly in circles among the trees. ',
        );
      }
      text(' ');
      if (s.coraloot2 === 1) {
        html(
          ' As you and your crew prepare to enter the old building, a large crashing sound, as if the forest around you is torn apart by a monsoon storm, suddenly turns your attention to the other side of the clearing! <br>' +
            '<br>' +
            " There, among the thick foliage, you spot something huge and scaley moving toward you – a lizard-like creature that's at least ",
        );
        if (s.measure === 1) {
          text('20 feet high');
        } else {
          text('five meters tall');
        }
        text(
          ". It's repitilian eyes glare at you with an eerie intelligence as it moves out from the forest, just twenty yards away from where you're standing. ",
        );
        if (t.gengirl !== undefined) {
          html('<br><br>');
          el('strong', {}, () => {
            show(t.gengirl, '_gengirl');
            text(':');
          });
          html(' <em>(Shaking voice) What… What a magnificent animal…</em>');
        }
        text(' ');
        s.coraloot2 = 2;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 1 && s.coraloot2 === 3) {
      html(
        " The huge creature looks like a destroyed planet, with smoking bullet holes that almost resemble asteroid craters. It's a huge accomplishment to defeat a creature of this magnitude, even if it looks like a juvenile. <br>" +
          '<br>',
      );
      if (t.gengirl !== undefined) {
        el('strong', {}, () => {
          show(t.gengirl, '_gengirl');
          text(':');
        });
        html(
          " <em>We fucking bested it! We're the kings of this jungle!</em><br><br> Your <strong>" +
            'WILLPOWER (+2)</strong> has increased! ',
        );
        s.masterwill += 2;
        text(' ');
        delete s.lootingmonster;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos >= 2) {
      text(' ');
      if (s.coraloot2 === 5) {
        text(' ');
        el('strong', {}, () => {
          html(
            ' 5 units of Leather added to Inventory!<br> 1 Power Katana added to Inventory!<br>' +
              ' 1 Coil Gun added to Inventory!<br> 2 Combat knives added to Inventory!<br>' +
              ' 25 units of Merchandise added to Inventory!<br> 1 Tendstim combat injector added to Inventory! ',
          );
          s.ownstima += 1;
          text(' ');
        });
        text(' ');
        s.leather += 5;
        text(' ');
        s.ownpowerkatana += 1;
        text(' ');
        s.owncoil += 1;
        text(' ');
        s.ownknife += 2;
        text(' ');
        s.swag += 25;
        text(' ');
        s.take = true;
        text(' ');
        delete s.coraloot2;
        text(' ');
      }
      text(' ');
      if (s.coraloot2 === 4) {
        html(
          ' You move through the entrance and enter a large room flanked by ten massive pillars. <br><br>' +
            " There's a heap of equipment lying haphazardly strewn in one corner; satchels, leather armors and weapons. After giving it a closer inspection, you observe bones sticking out from one of the moldy leather cuirasses. This is not a treasure trove – this is a gang of adventurers or raiders who've crawled into this building and died. ",
        );
        if (t.gengirl !== undefined) {
          html('<br><br>');
          el('strong', {}, () => {
            show(t.gengirl, '_gengirl');
            text(':');
          });
          html(
            ' <em>' +
              "What a horrible fate… They must've been injured by that beast and then bled to death in here or something…</em>",
          );
        }
        text('   ');
      }
      text(' ');
    }
    text(' ');
    addmins(6);
    text(' ');
    s.daycount += 1;
    text(' ');
  }
  text(' ');
  if (s.scaving === 24) {
    text(' ');
    if (s.adpos === 0) {
      html(
        ' Aria, exhausted but fortunately still alive, moves over to you a minute after the last fight is over. <br>' +
          '<br><strong>Aria:</strong> <em>' +
          "Alright, I think that was all of them. The prisoners are locked up in the barracks. We need to search the houses and free everyone. You gotta help me. Tell them you're an Icarus soldier and you'll find them. Move!</em>" +
          '  ',
      );
    }
    text(' ');
    if (s.adpos === 1) {
      html(
        " You follow Aria's order and search through two of the closest buildings. The numbers of prisoners are fewer than what you expected – the first barrack houses two teenage girls, one older woman and two boys not older than 12 years. The second compartment contains a group of four men in their 20s and 30s – of which two are in such a bad shape that they can't get out from their beds.  <br>" +
          '<br>' +
          ' It doesn’t take long before Aria shouts out. The roar of happy cries tells you that your girl has found what she was looking for. <br>' +
          "<br> Aria's <strong>Affection (+3)</strong> toward you has increased!<br> Aria's <strong>" +
          'WILLPOWER (+1)</strong> has increased! ',
      );
      s.npc.av11.willpower += 1;
      text(' ');
      s.npc.av11.masterlove += 3;
      text(' ');
    }
    text(' ');
    if (s.adpos === 2) {
      html(
        ' Following an order from your own slave isn’t something you intend to do. You take a stand at the entrance, letting Aria do all the hard work by searching through the barracks. <br>' +
          '<br>' +
          ' It doesn’t take long before she shouts out, however, and the roar of happy cries tells you that your girl has found what she was looking for. ',
      );
    }
    text(' ');
    if (s.adpos === 3) {
      html(
        " You move over to Aria, who's standing next to a group of half a dozen men in their late teens or early twenties. They look exhausted and sick – obviously affected by disease and malnutrition. <br>" +
          '<br>' +
          ' One of them looks at you with a genuine smile of gratitude. Aria presents him as Ezra Waylen, once a well-known ',
      );
      action('emkid', () => {
        s.history = 33;
        popup('History');
      });
      html(
        " that even you remember hearing about a few years back. You also recollect how the boy's choice to join up with rebels shook the very foundations of Emerald Island. <br>" +
          '<br><strong>Ezra:</strong> <em>' +
          'Shit! Thanks, man. You fucking saved us. I always knew Aria would be strong enough to break out from The Mastersphere and collect a new group of fighters. So, do we have a camp close by? We need to head out. Right fucking now.</em>' +
          '<br><br><strong>Aria:</strong> <em>' +
          "Hey, Ezra. I can't come with you. There's still work I need to do inside the walls. </em><br><br>" +
          '<strong>Ezra:</strong> <em>' +
          'Are you fucking screwing with me, girl? We need to gather the troops and build a new HQ! Today! Not fucking tomorrow.</em>' +
          '<br><br><strong>Aria:</strong> ',
      );
      el('em', {}, () => {
        text('Alright, fucking listen, okay. ');
        show(s.pcFirstName, '$pcFirstName');
        text(
          " here is… He's given me a platform to work from. Understood? And I have a debt to pay. So… You're fucking heading out with the rest of Icarus as their captain. Return to Omega Point and wait for my orders. Fortify that place, gather more men. It might take months before you hear from me again.",
        );
      });
      html(
        '<br><br><strong>Ezra:</strong> <em>' +
          "(Long sigh) Understood, commander! I'll loot this place and weaponize Icarus again. But we need to move. You better too – news of this raid will reach Ikaanos through the radio beacon in less than 12 hours.</em>" +
          ' ',
      );
    }
    text(' ');
    if (s.adpos === 4) {
      html(
        ' <strong>You:</strong> <em>' +
          "The equipment here will help you get some decent firepower. But here's a bag of dollar coins. Take it. You'll need them to get extra supplies and stims.</em>" +
          '<br><br><strong>2,000 dollars removed from Inventory!</strong><br><br>' +
          ' Aria looks at you with appreciation and says: <br><br><em>' +
          "That's… Very kind of you, Sir. Thank you. From the bottom of my heart.</em><br><br> Aria's <strong>" +
          'Respect (+2)</strong> and <strong>Affection (+4)</strong> toward you have increased! ',
      );
      s.npc.av11.respect += 2;
      text(' ');
      s.npc.av11.masterlove += 4;
      text(' ');
      s.quest_aria = 5;
      text(' ');
      s.cash -= 2000;
      text(' ');
    }
    text(' ');
    if (s.adpos === 5) {
      html(
        ' <strong>You:</strong> <em>' +
          "The equipment here will help you get some decent firepower. But here's a bag of golden dollars. Take it. You'll need them to get extra supplies and stims.</em>" +
          '<br><br><strong>5,000 dollars removed from Inventory!</strong><br><br>' +
          ' Aria gasps and looks at you with extreme appreciation and says: <br><br><em>' +
          "That's incredibly kind of you, Sir. Thank you. I mean it. I'll… Make sure to pay my debt, in any way possible.</em>" +
          "<br><br> Aria's <strong>Respect (+3)</strong> and <strong>Affection (+5)</strong>" +
          ' toward you have increased! <br><br>',
      );
      s.npc.av11.respect += 3;
      s.npc.av11.masterlove += 5;
      s.cash -= 5000;
      s.quest_aria = 6;
    }
    text(' ');
    if (s.adpos === 6) {
      html(' <strong>Aria:</strong> ');
      el('em', {}, () => {
        text("Alright, let's move guys. And ");
        show(s.pcFirstName, '$pcFirstName');
        text(
          ", we better get back to Gulnar before that old coot grows bored of waiting for us. Can't trust marsh dwellers too much…",
        );
      });
      text(' ');
      if (s.npc.av13.dayblock === 999) {
        html(
          '<strong>Caitlin:</strong><br><br><em>' +
            "I've actually come to the conclusion that marsh dwellers are considerably more trustworthy than Ikaanians. And I speak from my own experiences.</em>" +
            '<br><br><strong>Aria:</strong> <em>' +
            "Hey, no offence, Caitlin. Didn’t want to step on your troubled past. I was kidding, okay? Sorry. I'll buy you a drink when we return to our city HQ, okay?</em>" +
            ' ',
        );
      }
      html('<br><br>');
      el('center', {}, () => {
        include('MissionComp');
      });
      if (s.quest_aria === 4) {
        s.quest_aria = 5;
      }
    }
    text(' ');
  }
  text(' ');
  if (s.scaving === 26) {
    html(
      ' Nestled in a natural bay lies the heavily fortified hamlet of Hamah.  <br><br>' +
        ' The villagers here are used to pelters and monster hunters, but this doesn’t stop them to throw a suspicious glare at every newcomer who lands on their piers. ',
    );
  }
  text(' ');
  if (s.scaving === 27) {
    text(' ');
    if (s.adpos === 0) {
      text(
        ' Pushed up against the mighty stone structure of Hamah tower lies a medievalesque market that specializes in animal goods, ammunition and foodstuffs. ',
      );
    }
    text(' ');
    if (s.adpos === 1) {
      if (s.owncrossbow === 1 && s.activeweapon === 'crossbow') {
        t.nocross = true;
      }
      if (s.ownpistol === 1 && s.activeweapon === 'pistol') {
        t.nopistol = true;
      }
      if (s.ownrifle === 1 && s.activeweapon === 'rifle') {
        t.norifle = true;
      }
      if (s.ownautorifle === 1 && s.activeweapon === 'automaticrifle') {
        t.noautorifle = true;
      }
      if (s.ownshotgun === 1 && s.activeweapon === 'shotgun') {
        t.noshotgun = true;
      }
      el('div', { class: 'row ul' }, () => {
        el('div', { class: 'vendorleft left' }, () => {
          html('<div class="signvendor">Weapons</div><br>');
          if (s.owncrossbow >= 1) {
            action(
              () => {
                text('Crossbow ');
                if (s.owncrossbow >= 2) {
                  text('(x');
                  show(s.owncrossbow, '$owncrossbow');
                  text(')');
                }
              },
              () => {
                goto('ScavOut');
                s.event = 1;
              },
            );
            html('<div class="tex5px"><br></div>');
          }
          text(' ');
          if (s.ownpistol >= 1) {
            action(
              () => {
                text('9mm pistol ');
                if (s.ownpistol >= 2) {
                  text('(x');
                  show(s.ownpistol, '$ownpistol');
                  text(')');
                }
              },
              () => {
                goto('ScavOut');
                s.event = 2;
              },
            );
            html('<div class="tex5px"><br></div>');
          }
          text(' ');
          if (s.ownshotgun >= 1) {
            action(
              () => {
                text('Shotgun ');
                if (s.ownshotgun >= 2) {
                  text('(x');
                  show(s.ownshotgun, '$ownshotgun');
                  text(')');
                }
              },
              () => {
                goto('ScavOut');
                s.event = 3;
              },
            );
            html('<div class="tex5px"><br></div>');
          }
          text(' ');
          if (s.ownrifle >= 1) {
            action(
              () => {
                text('.30-06 Rifle ');
                if (s.ownrifle >= 2) {
                  text('(x');
                  show(s.ownrifle, '$ownrifle');
                  text(')');
                }
              },
              () => {
                goto('ScavOut');
                s.event = 4;
              },
            );
            html('<div class="tex5px"><br></div>');
          }
          text(' ');
          if (s.ownautorifle >= 1) {
            action(
              () => {
                text('Auto Rifle ');
                if (s.ownautorifle >= 2) {
                  text('(x');
                  show(s.ownautorifle, '$ownautorifle');
                  text(')');
                }
              },
              () => {
                goto('ScavOut');
                s.event = 5;
              },
            );
            html('<div class="tex5px"><br></div>');
          }
        });
        el('div', { class: 'vendorleft left' }, () => {
          html('<div class="signvendor">Other</div><br>');
          if (s.bolts >= 1) {
            action(
              () => {
                text('Bolts ');
                if (s.bolts >= 2) {
                  text('(x');
                  show(s.bolts, '$bolts');
                  text(')');
                }
              },
              () => {
                goto('ScavOut');
                s.event = 60;
              },
            );
            html('<div class="tex5px"><br></div>');
          }
          text(' ');
          if (s.a9mm >= 1) {
            action(
              () => {
                text('9mm ');
                if (s.a9mm >= 2) {
                  text('(x');
                  show(s.a9mm, '$a9mm');
                  text(')');
                }
              },
              () => {
                goto('ScavOut');
                s.event = 61;
              },
            );
            html('<div class="tex5px"><br></div>');
          }
          text(' ');
          if (s.a12g >= 1) {
            action(
              () => {
                text('Shells ');
                if (s.a12g >= 2) {
                  text('(x');
                  show(s.a12g, '$a12g');
                  text(')');
                }
              },
              () => {
                goto('ScavOut');
                s.event = 62;
              },
            );
            html('<div class="tex5px"><br></div>');
          }
          text(' ');
          if (s.a306 >= 1) {
            action(
              () => {
                text('.30-06 ');
                if (s.a306 >= 2) {
                  text('(x');
                  show(s.a306, '$a306');
                  text(')');
                }
              },
              () => {
                goto('ScavOut');
                s.event = 63;
              },
            );
            html('<div class="tex5px"><br></div>');
          }
          text(' ');
          if (s.a556 >= 1) {
            action(
              () => {
                text('7.62 ');
                if (s.a556 >= 2) {
                  text('(x');
                  show(s.a556, '$a556');
                  text(')');
                }
              },
              () => {
                goto('ScavOut');
                s.event = 64;
              },
            );
            html('<div class="tex5px"><br></div>');
          }
          text(' ');
          if (s.swag >= 1) {
            action(
              () => {
                text('Merchandise ');
                if (s.swag >= 2) {
                  text('(x');
                  show(s.swag, '$swag');
                  text(')');
                }
              },
              () => {
                goto('ScavOut');
                s.event = 81;
              },
            );
            html('<div class="tex5px"><br></div>');
          }
        });
      });
    }
    text(' ');
    if (s.adpos === 2) {
      el('div', { class: 'storybox' }, () => {
        el('div', { class: 'row' }, () => {
          el('div', { class: 'resholder' }, () => {
            el('div', { class: 'lighthover' }, () => {
              action(
                () => {
                  image(s.imgpath + '/Stuff/foodbutt.png');
                },
                () => {
                  text(' \t');
                  goto('ScavOut');
                  text(' \t');
                  s.event = 1;
                  text(' ');
                },
              );
            });
          });
          el('div', { class: 'resholder' }, () => {
            el('div', { class: 'lighthover' }, () => {
              action(
                () => {
                  image(s.imgpath + '/Stuff/peltbutt.png');
                },
                () => {
                  text(' \t');
                  goto('ScavOut');
                  text(' \t');
                  s.event = 2;
                  text(' ');
                },
              );
            });
          });
          if (t.spacehere === true && s.quest_space === 1 && s.ownspartanhelmet !== 1) {
            el('div', { class: 'resholder lightholder' }, () => {
              action(
                () => {
                  image(s.imgpath + '/Stuff/spartanbutt.png');
                },
                () => {
                  text(' \t');
                  goto('ScavOut');
                  text(' \t');
                  s.event = 203;
                  text(' ');
                },
              );
            });
          } else {
            el('div', { class: 'resholder' }, () => {
              el('div', { class: 'opac' }, () => {
                image(s.imgpath + '/Weapons/buttempty.png');
              });
            });
          }
          el('div', { class: 'resholder' }, () => {
            el('div', { class: 'opac' }, () => {
              image(s.imgpath + '/Weapons/buttempty.png');
            });
          });
        });
        html('<br><br>');
      });
    }
    text(' ');
  }
  text(' ');
  if (s.scaving === 28) {
    text(' ');
    if (s.cat_beast === 1) {
      text(' ');
      s.pic = 9;
      html(
        ' <strong>Caitlin:</strong> <em>The water is just up ahead. I need to take one more sample that…</em>' +
          '<br><br>' +
          " Caitlin's whispering words are suddenly interrupted by a low growl that vibrates through every cell of your body. Past the thick vines and bushes in front of you, you're all able to see the scaley mass of a gargantuan creature. It's a charuck, crawling towards the body of water you've been following for the past ten minutes.  <br>" +
          '<br>' +
          " There's something odd about it, however; it's moving tremendously slow, with blood-red wounds covering large parts of its body. This is a wounded specimen; that's obviously been in combat with another creature that could match its strength.  <br>" +
          '<br><strong>Caitlin:</strong> ',
      );
      el('em', {}, () => {
        text(
          "Damn. It's here for the water. We… Need to… Take care of it. That creature could be here for weeks, and it'll attack us if we advance. Mr. ",
        );
        show(s.pcLastName, '$pcLastName');
        text('. I understand if this is too dangerous.');
      });
      html(
        "<br><br><strong><em>You need to finish off the charuck in order to progress Caitlin's quest!</em>" +
          '</strong> ',
      );
      t.beastfight = true;
      text(' ');
    } else {
      text(' ');
      if (s.quest_cat === 3) {
        text(' ');
        s.pic = 2;
        text(' ');
        s.break = true;
        text(' ');
        s.music = 13;
        html(
          ' Ahead, you see direct sunlight streaming down through the jungle canopy, which opens over a large pool of water that feeds the stream you have been following. The water looks strange: Its color is uniform across its entire surface, a deep shade of blue that almost seems to beckon you into its depths. Stranger still, you notice that there are no streams feeding into the pool. <br>' +
            '<br><em>“It’s a spring,”</em> says Caitlin. <em>' +
            '“This water is coming up from deep underground – the pool must be the mouth of an old lava tube. Maybe there is some sort of biological activity happening down there, like there is surrounding the thermal vents deep in Earth’s oceans. <br>' +
            '<br>' +
            ' It could be some variety of fungus that is able to sustain its metabolism by direct capture of thermal energy, or maybe something entirely outside our current understanding of Raanic life. Can you imagine if we had a submersible, like the ones they use to explore the ocean depths on Earth – what we would find down there?”</em>' +
            '<br><br> Your slave pauses, gazing into the pool. <em>' +
            '“For years, finding this place was the only thing that mattered to my parents – and here we are.”</em>' +
            '<br><br> She turns to look at you: <em>' +
            '“Thank you, Master. I know that mounting this expedition took substantial effort and resources – and I also know that I’m not your favorite slave. In fact, it’s probably safe to say that I’m a real pain in your ass sometimes. <br>' +
            '<br>' +
            ' Don’t get your hopes up that’s going to change any time soon, but I do want you to know that this means a lot to me – more than I can even say.”</em>' +
            '<br><br> With that, she retrieves her scientific kit and begins collecting water samples',
        );
        if (s.merc1state >= 1 || s.merc2state >= 1) {
          text(', while your mercs keep an uneasy watch on the treeline');
        }
        html('. <br><br>');
        include('Journal');
        text(' ');
        delete s.cat_beast;
        text(' ');
        s.quest_cat = 4;
        text(' ');
      }
      text(' ');
      if (s.quest_cat === 2) {
        text(' ');
        s.pic = 1;
        text(' ');
        s.take = 1;
        html(
          " You're standing alongside a narrow, fast-flowing stream in a dense jungle – the sun completely eclipsed by the heavy canopy overhead. The air is alive with sound from Raana’s omnipresent wildlife, screeching and slithering all around you. <br>" +
            '<br>' +
            ' Caitlin kneels beside the stream, seemingly at home in this savage wilderness. Although she is nothing more than an item of your household property – and a rather troublesome one, at that – it is hard not to be impressed with her cool professionalism and steely resolve as she examines her parents’ field notes and a hand-sketched map of the surrounding terrain. <br>' +
            '<br> Gathering up her papers and rising to her feet, she says: <br><br><em>' +
            ' “This is definitely it. All of the samples we’ve taken previously, along with an analysis of how the disease is distributed in the watershed downstream, indicates that whatever the source of the affliction, it originates with this waterway. The pattern of diffusion suggests the further upstream we go the more concentrated whatever it is will become.” <br>' +
            '<br>' +
            ' “Make sure you’ve got plenty of canteens that you filled up in the city. If you value your eyesight at all, you do not want to be drinking this shit. Let’s go." </em>' +
            '<br><br>' +
            ' The jungle seems to close in ahead of you, dark and foreboding, but Caitlin sets off like it’s a casual walk along the river in Ikaanos – even as your hardened mercs shift uncomfortably in their boots before following after her. <br>' +
            '<br>',
        );
        include('Journal');
        text(' ');
        s.quest_cat = 3;
        text(' ');
      }
      text('  ');
    }
    text(' ');
  }
  text(' ');
  if (s.scaving === 29) {
    text(' ');
    if (s.adpos === 0) {
      text(' ');
      show(s.crewword, '$crewword');
      text(
        " are standing outside an abandoned house about 500 yards away from Hamah village. However, it feels like it's a week's journey back to civilization from here; the temperate rainforest is unexplainably thick, and there are no jungle noises except a quiet humming from insects.  ",
      );
      if (s.quest_dengi === 4) {
        html(
          '<br><br>' +
            ' You can hear faint screams coming from nearby dengi marauder camps – probably uttered by captives taken from Hamah Bay. ',
        );
        if (t.genmerc !== undefined) {
          html('<br><br>');
          el('strong', {}, () => {
            show(t.genmerc, '_genmerc');
            text(':');
          });
          html(
            ' <em>' +
              'We live in dark times. Better be careful. We wouldn’t wanna end up in one of their feeding camps.</em>' +
              ' ',
          );
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 1) {
      text(' ');
      if (s.adpos2 === 0) {
        html(
          ' You enter the building through the main door, which is unlocked. <br><br>' +
            " The rooms are strangely untouched and well-preserved from looters. There is no graffiti, no broken windows and not a single smashed furniture. You're either far away from Raider territory or there's something that makes people avoid this house. ",
        );
      } else {
        text(" You're standing inside an abandoned building not far from Hamah village. ");
      }
      html(
        '<br><br>' +
          " There's a really strange painting hanging in the main room, above an antique mantlepiece. <br><br>",
      );
      if (s.hamloot === undefined) {
        text(
          ' There are also several interesting items scattered throughout the building that you could sell back in Ikaanos – old radio equipment, cloth and some scrap metal. ',
        );
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 2) {
      text(
        " You feel a strange dizziness by just observing the painting – like it's pulling you into a vivid dreamland. The drowsiness frightens you and you're forced to pull your eyes away from the mesmerizing picture, almost afraid that it'll make you fall unconscious. ",
      );
      if (s.occulthamah === undefined) {
        html('<br><br> Your <strong>Occult (+1)</strong> skill has increased! ');
        s.occult += 1;
        text(' ');
        s.occulthamah = true;
        text(' ');
        s.missiontake = true;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 3) {
      html(
        ' <strong> 12 C-boards added to Inventory!<br> 24 units of Merchandise added to Inventory!<br>' +
          ' 5 units of Scrap metal added to Inventory!<br> 5 units of Cloth added to Inventory! </strong> ',
      );
      s.cboards += 12;
      text(' ');
      s.swag += 24;
      text(' ');
      s.scrap += 5;
      text(' ');
      s.cloth += 5;
      text(' ');
      s.hamloot = 1;
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.scaving === 30) {
    text(' ');
    s.pic = 3;
    text(' ');
    if (s.adpos === 0) {
      text(' You find your slave Caitlin sitting sullen in your kitchen, listlessly poking at her ');
      if (s.daycount <= 110) {
        text('breakfast');
      } else {
        text('dinner');
      }
      html(
        ', seemingly without having taken even a single bite. <br><br><strong>You:</strong> <em>' +
          '“Is there a problem, Caitlin?”</em><br><br><strong>Caitlin:</strong> <em>“Master, I’m sorry…”</em>' +
          '<br><br> (Long silence) <br><br><strong>You:</strong> <em>' +
          '“After all of that effort and expense, you’re going to make me ask what happened at Kymanto Hall?”</em>' +
          "<br><br> Caitlin's shoulders sink and she bows her head – her expression despairing. <br><br>" +
          '<strong>Caitlin:</strong> <em>“No, Master. I’m… I’m sorry, Master,”</em> she stammers. <em>' +
          '“I… The… I was unable to synthesize a candidate treatment in the Kymanto laboratory. <br><br>' +
          ' Master. I failed.”</em><br><br><strong> How do you respond to Caitlin’s news? </strong> ',
      );
      s.quest_cat = 11;
      text(' ');
      s.busy = 56;
      text(' ');
    }
    text(' ');
    if (s.adpos === 1) {
      html(
        ' <strong>You:</strong><em>' +
          ' "Caitlin: Look at me. You weren’t successful this time, but I’m sure you learned something about the disease in the process – something that opened up another approach you can try?”</em>' +
          '<br><br> Your slave shakes her head and responds: <br><br><em>“It’s impossible, Master,”</em>' +
          ' she sighs. <em>' +
          '“It comes down to a question of how Raanic molecular biology interfaces with our organic make up. I assumed it would be like an ordinary disease process – a virus or a bacteria, or even a fungus – but it’s nothing like that. As best I could tell there is some sort of subatomic interaction that produces an auto-immune response… <br>' +
          '<br> “Like I said: It’s impossible…”</em><br><br>' +
          ' You move over to her and put a gentle hand on her shoulder. <br><br><em>“Caitlin,”</em>' +
          ' you begin. <em>' +
          '“I never met your parents, but I am absolutely certain they never taught you the meaning of the word ‘impossible.’ There has to be something you can do, right?”</em>' +
          '<br><br> She thinks for a moment, then looks up at you. <em>' +
          '“Actually, you might be right, Master. I need to go to the academy in Whitehaven and do some research. May I, please? It will only take a day or two.”</em>' +
          '<br><br>' +
          ' You agree, and Caitlin is immediately out the door, her satchel of field notes and lab results in her hand. <br>' +
          '<br> Her <strong>WILLPOWER (+1)</strong>, <strong>Happiness (+5)</strong> and <strong>' +
          'Affection (+6)</strong> toward you have increased! ',
      );
      if (s.ver >= 10830) {
        text(' ');
        s.npc.av13.willpower += 1;
        s.npc.av13.happiness += 5;
        s.npc.av13.masterlove += 6;
        text(' ');
      } else {
        text(' ');
        s.willpower += 1;
        s.happiness += 5;
        s.masterlove += 6;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 2) {
      html(
        ' <strong>You:</strong> <em>' +
          '“Of course. Although the fault is mine, really: I never should have trusted a dumb whore like you to deliver on something like this.”</em>' +
          '<br><br>' +
          ' You advance on her menacingly, and she shrinks back into her chair. You grab a handful of her hair. She yelps in pain. <br>' +
          '<br><em>“This,”</em> you say, violently shaking her head. <em>“This is useless!”</em><br><br>' +
          ' With your other hand, you reach down and grasp the space between her legs. She gasps. <br><br>' +
          '<strong>You:</strong> <em>' +
          '“This is the only part of you that is worth anything – and even then, it isn’t much,” </em>' +
          'you say, grabbing her pussy hard through her clothes. <em>' +
          '“Do you know what? We’re done! After I have my breakfast, you and I are going to take a walk over to the Redhaven market. There, you’re going to spend the next year giving blowjobs for $5 each to anybody who wants one – through a ring gag, if that’s what it takes.” <br>' +
          '<br>' +
          ' “I bet when I come back next year you’ll understand your role in this world. You’ll beg me to bring you back here. You’ll beg me to fuck you in the ass – and you will stop thinking you are so damn special!”</em>' +
          '<br><br> Caitlin is quaking in terror. <br><br><em>“No, Master! Please, Master!”</em>' +
          ' she cries. <em>“There might be a way…”</em><br><br><strong>You:</strong> <em>“A way to what?”</em>' +
          '<br><br><em>“A-a way to synthesize a cure,”</em> she says, suddenly focused and alert. <em>' +
          '“Please, Master… You have every right to be angry with me. It’s my fault – I assumed it was going to be something like a virus or a bacteria, but it’s something else entirely. <br>' +
          '<br>' +
          ' Please, just give me a couple of days at the Whitehaven Academy to do some research… Please, Master! Just a few days, please!”</em>' +
          '<br><br><strong>You:</strong> <em>' +
          '"Alright. You got two days. If you fail me again, you know what\'ll happen!"</em><br><br>' +
          ' Her <strong>WILLPOWER (-4)</strong>, <strong>Happiness (-5)</strong> and <strong>' +
          'Affection (-6)</strong> toward you have increased! ',
      );
      if (s.ver >= 10830) {
        text(' ');
        s.npc.av13.willpower -= 4;
        s.npc.av13.happiness -= 5;
        s.npc.av13.masterlove -= 6;
        text(' ');
      } else {
        text(' ');
        s.willpower -= 4;
        s.happiness -= 5;
        s.masterlove -= 6;
        text(' ');
      }
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.scaving === 31) {
    text(' ');
    s.pic = 4;
    text(' ');
    if (s.adpos === 0) {
      html(
        ' Caitlin is pacing nervously when you approach her, having completed her research at the Whitehaven Academy. <br>' +
          '<br><strong>You:</strong> <em>“Did you find a way to synthesize a treatment?”</em><br><br><strong>' +
          'Caitlin:</strong> <em>“Yes, Master. I did – but I don’t think you’re going to like it.”</em><br><br>' +
          '<strong>You:</strong> <em>' +
          '“Speak plain, girl! Finding a treatment is the whole reason I’ve committed all of this time, money and effort. Why wouldn’t I like it that you’ve found a way to accomplish that goal?”</em>' +
          '<br><br><strong>Caitlin:</strong> <em>' +
          '“It’s going to be… expensive – really expensive. It turns out I was right, that the disease process that causes Fetid Blindness is entirely unlike anything we are familiar with, such as a virus, a bacterial infection, or a fungal growth. <br>' +
          '<br>' +
          ' The molecular biology of this particular Raanic specimen interfaces with our own biology at a subatomic level, which causes an auto-immune response in our cells. Essentially, it re-shapes our own living tissue so that our immune system sees it as an invading microorganism and destroys it. <br>' +
          '<br>' +
          ' I can devise a treatment – likely it won’t even be that expensive to produce – but first I have to be able to understand what is happening at the quantum level.”</em>' +
          '<br><br> She continues: <em>' +
          '“There is only one way to do that on the whole planet… Well, technically, it’s not even on the planet – it’s the Quantum Variance Sublimator on board the Mastersphere. Essentially, it’s the most powerful microscope on this side of the galaxy. <br>' +
          '<br>' +
          ' Before the Severance, QVS weren’t that uncommon on Earth: Any top-tier graduate school in the physical sciences had one. But here, on Raana… Well, now you see the problem.”</em>' +
          '<br><br>' +
          ' You are silent for a long moment. Gaining access to the Mastersphere and the powerful technology it still possesses is not something that can be entirely purchased with mere coin. You will need to look to an entirely different form of currency – and, your slave is right: It would be expensive. <br>' +
          '<br><strong>You:</strong> <em>' +
          '“Give me some time to think on this, Caitlin – this is no small thing that you are asking.”</em><br>' +
          '<br><strong>Caitlin:</strong> <em>“I know, Master,”</em>' +
          ' she replies, carefully measuring her words. <em>“I know.”</em><br><br><strong>You:</strong> <em>' +
          '“This may take some time, so you will need to be patient. In the interim, I want you to return to your duties as a member of my household.”</em>' +
          '<br><br><strong>Caitlin:</strong> <em>' +
          '“Yes, Master. I will. Thank you for your consideration, Master.”</em><br><br>',
      );
      include('Journal');
      html('<br>');
      s.quest_cat = 14;
      s.busy = 0;
    }
    text(' ');
  }
  text(' ');
  if (s.scaving === 32) {
    text(' ');
    s.pic = 6;
    html(
      ' Even before you personally lay eyes on Caitlin, you know she was successful. The atmosphere in your home is electric, with your other slaves brimming over with Caitlin’s infectious enthusiasm as they prepare for the day ahead. <br>' +
        '<br> When you find her standing in the entry hall, her reaction is immediate. <br><br><em>' +
        '“It worked, Master!”</em>' +
        ' she squeals, before launching herself at you in a full-body hug that leaves no part of her in contact with the floor. <br>' +
        '<br>' +
        ' You cannot help but smile and return the kisses she plants all over your face while holding herself tight against your body. You eventually persuade her to sit down at your ',
    );
    if (s.kitchen >= 3) {
      text('luxurious');
    }
    html(
      ' kitchen table and share the results of her journey.  <br><br><em>“I was right, Master!”</em>' +
        ' she crows. <em>' +
        '“The QVS made it so easy to see what was happening, it was honestly pretty simple. And, the best part is, they have a functioning molecular printer on board the Mastersphere, so I was able to synthesize an initial batch of the cure so we can start testing right away!”</em>' +
        '<br><br>' +
        ' She pulls a glass vial from her satchel, filled with a blue fluid, and holds it up for everyone to admire. <br>' +
        '<br><em>“The good news is that this will actually be pretty easy to brew up, even down here,”</em>' +
        ' she explains. <em>' +
        '“I mean, we couldn’t do it here at home, but it will be easy and cheap for someplace like the Whitehaven Academy. I already have the procedure all written out.”</em>' +
        '<br><br>' +
        ' Your slave retrieves a clutch of papers, printed with elaborate chemical formulas, spreading them out across the table. <br>' +
        '<br><em>' +
        '“Please, Master! Let’s head out to the Red River basin right now so we can start field testing!”</em>' +
        ' she cries. <em>' +
        '“But, it’s going to work! There is literally no way it can’t work! Oh, Master! Thank you so much for believing in me! You’ll see! We’re going to help so many people!”</em>' +
        '<br><br> Unable to contain herself, she jumps into your lap and smothers you with kisses. <br><br>' +
        '<strong>Journal updated!</strong> ',
    );
    s.quest_cat = 20;
    text(' ');
  }
  text(' ');
  if (s.scaving === 33) {
    text(' ');
    if (s.adpos === 0) {
      text(' ');
      s.pic = 7;
      text(
        ' When you arrive at the squalid village along the banks of the Red River, it is immediately evident that its mud-smeared inhabitants know Caitlin. They pour out of their huts and approach her, softly murmuring her name, almost like a prophet walking among the faithful. As her associates, you ',
      );
      if (s.crew >= 3) {
        text('and the rest of your party');
      }
      html(
        ' are offered all of the meager hospitality the small settlement can offer. <br><br><em>' +
          '“Don’t drink the water,”</em> Caitlin reminds you. <br><br>' +
          ' She takes her time speaking with the villagers, who are devastated to learn of her parents’ deaths, but grateful for her return to them. When she does finally broach the subject of treating Fetid Blindness, which has turned maybe 15% of the villagers’ eyes milky white, she is surprisingly reserved – given the fervent enthusiasm she has demonstrated to you. <br>' +
          '<br>' +
          ' The afflicted villagers queue up outside a hut where she has established a makeshift clinic for the day and she administers the treatment directly into their eyes with a hypodermic needle.  <br>' +
          '<br>' +
          ' You cannot help but wince at the sight of the needle penetrating each diseased cornea, but Caitlin completes each maneuver with compassion, professionalism and remarkable precision. <br>' +
          '<br><em><strong>You must spend the entire day at this location to proceed!</strong></em><br>',
      );
      s.noshow = true;
      addhours(2);
      text(' ');
      s.daycount += 20;
      text(' ');
      include('WeatherTimeEffect');
      text(' ');
      addhours(2);
      text(' ');
      s.daycount += 20;
      text(' ');
      include('WeatherTimeEffect');
      text(' ');
      addhours(2);
      text(' ');
      s.daycount += 20;
      text(' ');
      include('WeatherTimeEffect');
      text(' ');
      addhours(2);
      text(' ');
      s.daycount += 20;
      text(' ');
      include('WeatherTimeEffect');
      text(' ');
    }
    text(' ');
    if (s.adpos === 1) {
      text(' ');
      s.pic = 8;
      text(' ');
      s.noshow = true;
      text(' ');
      addhours(2);
      text(' ');
      s.daycount += 20;
      text(' ');
      include('WeatherTimeEffect');
      text(' ');
      addhours(2);
      text(' ');
      s.daycount += 20;
      text(' ');
      include('WeatherTimeEffect');
      text(' ');
      addhours(2);
      text(' ');
      s.daycount += 20;
      text(' ');
      include('WeatherTimeEffect');
      text(' ');
      addhours(2);
      text(' ');
      s.daycount += 20;
      text(' ');
      include('WeatherTimeEffect');
      text(' ');
      addhours(2);
      text(' ');
      s.daycount += 20;
      text(' ');
      include('WeatherTimeEffect');
      text(' ');
      addhours(2);
      text(' ');
      s.daycount += 20;
      text(' ');
      include('WeatherTimeEffect');
      text(' ');
      addhours(2);
      text(' ');
      s.daycount += 20;
      text(' ');
      include('WeatherTimeEffect');
      text(' ');
      addhours(2);
      text(' ');
      s.daycount += 20;
      text(' ');
      include('WeatherTimeEffect');
      text(' ');
      s.tired = false;
      text(
        ' The next 24 hours pass quietly, with Caitlin attending to the villagers’ other medical needs – properly setting broken bones and treating parasitic infections – while you wait for the treatment to take effect. On the morning of the second day, you are awoken from a light sleep by the sound of a woman’s voice, shrieking. ',
      );
      if (s.crew >= 3) {
        text('Along with your mercs, you');
      } else {
        text('You');
      }
      html(
        ' grab your weapons and head out to investigate. You find the woman standing in the middle of the village, blinking in the morning sunlight. The villagers have all gathered around, staring at her in awe. <br>' +
          '<br>' +
          ' You cannot fathom the cause for all the commotion, until you recognize the woman as being among the first to receive Caitlin’s treatment. Her eyes are clear. Caitlin is attempting to administer an exam, using a pen light to check her corneas – but the woman will have none of it. She falls to her knees, hugging Caitlin’s legs like a child clinging to her mother. <br>' +
          '<br>' +
          ' Within another five hours, each of the villagers who received Caitlin’s treatment has recovered their eyesight, and their profound admiration for your slave has been transformed into reverence. <br>' +
          '<br>',
      );
      s.quest_cat = 21;
      html('<strong>Journal updated!</strong> ');
    }
    text(' ');
  }
  text(' ');
  if (s.scaving === 34) {
    text(' ');
    if (s.adpos === 0) {
      text(' ');
      s.pic = 99;
      html(
        ' Do you want to <strong>donate</strong> (high Influence gain) or <strong>license</strong>' +
          ' (high monetary gain) the cure?  ',
      );
    }
    text(' ');
    if (s.event5 !== true) {
      text(' ');
      if (s.adpos === 1 || s.adpos === 2) {
        text(' How do you announce your findings toward the head dean and the medical faculty? ');
        s.adpos2 = 0;
        text(' ');
        s.event5 = true;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos >= 1 && s.adpos2 >= 0) {
      text(' ');
    }
    text(' ');
    if (s.adpos === 1 && s.adpos2 !== 0) {
      text(' ');
      s.pic = 9;
      html(
        ' The dean of the academy is astonished by the news you have brought him – and initially quite skeptical, as well. However, when Caitlin provides the documentation and test results that confirm the news, he sits in stunned silence for a full 30 seconds. Then, he starts shouting for his assistant to begin immediate preparations for all of the members of the academy to gather immediately for an important announcement. <br>' +
          '<br>' +
          ' He is more astonished still when you declare your intentions to donate the cure to the Whitehaven Academy for the betterment of all humanity on Raana. He actually stumbles getting up from his desk to shake your hand and thanks you profusely for your public-minded decision. <br>' +
          '<br>' +
          ' A few hours later, wearing full academic regalia, you stand before the assembled faculty and students of the academy, receiving their adulation and applause for your extraordinary achievements and generosity. Various grandees and public officials hold you up as an example for all Ikaanian citizens to follow and you are bestowed with a humanitarian award – along with a small cash prize – in recognition of everything you have done. <br>' +
          '<br>' +
          ' Finally given the opportunity to speak for yourself, you step to the lectern and look off to the side of the stage, where Caitlin stands watching you from the shadows, smiling at you warmly. You begin your address: <br>' +
          '<br>',
      );
      if (s.adpos2 === 1) {
        html(
          ' <em>' +
            '“It is a privilege to stand before you here today, and to be recognized for this achievement. However, you must know that I did not achieve it alone… Indeed, most of the work that has made this moment possible is owed to a member of my household: Caitlin Tensor.”</em>' +
            '<br><br>' +
            ' You beckon Caitlin to come join you on stage, her face burning bright red with embarrassment. She vigorously shakes her head, <em>' +
            '“No!”</em> However, you keep gesturing to her and soon the crowd is cheering, as well. <br><br>' +
            ' Dressed for the jungle instead of a formal academic ceremony, she meekly joins you at the lectern, offering a small wave to the packed auditorium. The cheers grow louder and the two of you bask together in the crowd’s adulation. <br>' +
            "<br> Caitlin's <strong>Affection (+20)</strong> toward you has increased! ",
        );
        s.npc.av13.prest += 50;
        text(' ');
        s.npc.av13.masterlove += 20;
        text(' ');
        s.npc.av13.happiness += 10;
        text(' ');
        s.npc.av13.defiance = 0;
        text(' ');
        s.quest_cat = 24;
        text(' ');
      } else {
        text(' ');
        s.pic = 9;
        html(
          ' <em>' +
            '“It is a great honor to stand here before you today, one in a long line of men who have worked to advance humanity’s conquest of Raana – to make a better home for ourselves and our posterity out among the stars. While we may have been cut off from Earth, let it not be said that we have failed to make great strides and advances of our own.”</em>' +
            ' ',
        );
        s.quest_cat = 23;
        text(' ');
      }
      html('<br><br><strong>Disposition (The Academy)</strong> has increased (+30)! ');
      s.aca_disp += 30;
      html('<br><br>');
      t.credgain = 2500;
      t.reward = 3000;
      include('MissionComp');
      text(' ');
    }
    text(' ');
    if (s.adpos === 2 && s.adpos2 !== 0) {
      text(' ');
      s.pic = 10;
      html(
        ' The dean is astonished by the news you have brought him – and initially quite skeptical, as well. However, when Caitlin provides the documentation and test results that confirm the news, he sits in stunned silence for a full 30 seconds. Then, he shouts for his assistant and orders him to begin immediate preparations for all of the members of the academy to gather immediately for an important announcement. <br>' +
          '<br>' +
          ' When you explain your desire to license the cure to Whitehaven Academy, to allow for its manufacturing and distribution, he receives the idea warmly and summons the institution’s general counsel to negotiate a contract – which includes a generous cash settlement as well as recognizing your role in creating the cure. <br>' +
          '<br>' +
          ' A few hours later, wearing full academic regalia, you stand before the assembled faculty and students of the academy, receiving their adulation and applause for your extraordinary achievements and generosity. Various grandees and public officials hold you up as an example for all Ikaanian citizens to follow. <br>' +
          '<br>' +
          ' Finally given the opportunity to speak for yourself, you step to the lectern and look off to the side of the stage, where Caitlin stands watching you from the shadows, smiling at you warmly. You begin your address: <br>' +
          '<br>',
      );
      if (s.adpos2 === 1) {
        html(
          ' <em>' +
            ' “It is a privilege to stand before you here today, and to be recognized for this achievement. However, you must know that I did not achieve it alone… Indeed, most of the work that has made this moment possible is owed to a member of my household: Caitlin Tensor.” </em>' +
            '<br><br>' +
            ' You beckon Caitlin to come join you on stage, her face burning bright red with embarrassment. She vigorously shakes her head, “No!” However, keep gesturing to her and soon the crowd is cheering, as well. <br>' +
            '<br>' +
            ' Dressed for the jungle instead of a formal academic ceremony, she meekly joins you at the lectern, offering a small wave to the packed auditorium. The cheers grow louder and the two of you bask together in the crowd’s adulation. ',
        );
        s.quest_cat = 25;
        html("<br><br> Caitlin's <strong>Affection (+20)</strong> toward you has increased! ");
        s.npc.av13.prest += 50;
        text(' ');
        s.npc.av13.masterlove += 20;
        text(' ');
        s.npc.av13.happiness += 10;
        text(' ');
        s.npc.av13.defiance = 0;
        text(' ');
        s.pic = 10;
        text(' ');
      } else {
        text(' ');
        s.pic = 9;
        html(
          ' <em>' +
            '“It is a great honor to stand here before you today, one in a long line of men who have worked to advance humanity’s conquest of Raana – to make a better home for ourselves and our posterity out among the stars. While we may have been cut off from Earth, let it not be said that we have failed to make great strides and advances of our own.”</em>' +
            ' ',
        );
        s.quest_cat = 26;
        text(' ');
        s.npc.av13.prest += 5;
        text(' ');
      }
      html('<br><br><strong>Retainer (+$125/day) added!</strong><br><br>');
      t.credgain = 750;
      include('MissionComp');
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.scaving === 35) {
    text(' ');
    if (s.adpos === 0) {
      html(
        ' After trekking more than two miles through the dense jungle, Rebecca abruptly turns right and begins ascending a grassy hill, thick with bushes and clusters of haal trees. <br>' +
          '<br><strong>Rebecca:</strong> <em>' +
          "Okay, it's up here. Follow me. … Man, this feels almost like yesterday. This used to be my home.</em>" +
          '<br><br>' +
          ' It takes less than a minute before your crew lands on the top of the hill, overlooking a primitive and seemingly desolated camp with a couple of wind-torn tents and a small fireplace. <br>' +
          '<br><strong>Rebecca:</strong> ',
      );
      el('em', {}, () => {
        text('Alright. Welcome to my old home');
        if (t.rebwill <= 29) {
          text(', Master');
        }
        text('. Make yourself comfortable. Maybe we could spend the night here.');
      });
      text(' ');
    }
    text(' ');
    if (s.adpos === 1 && s.action2 !== true) {
      html(
        ' You decide to search through the deplorable camp site before settling down.  <br><br><strong>' +
          "You:</strong> <em>Are you sure this place's abandoned? It looks relatively new.</em><br><br>" +
          " Rebecca's eyes wander between the tents and the surrounding area. <br><br><strong>Rebecca:</strong>" +
          ' <em>' +
          " I don't think the scavvies that used to live here hunt these lands anymore. (Laughs) They would never make it without me. </em>" +
          ' ',
      );
      if (t.budhere === true) {
        html(
          '<br><br><strong>Bud:</strong> <em>' +
            "Look at these bottles o' booze, yo. They're still full. We should light up a fire and throw a party.</em>" +
            ' ',
        );
        if (t.anselhere === true) {
          html(
            '<br><br><strong>Ansel:</strong> <em>' +
              "Idiot. And have five charucks on our doorstep? I'll gladly feed them your scrawny ass.</em> ",
          );
        }
        text(' ');
      }
      html(
        '<br><br>' +
          ' The moment you start searching the inner parts of the camp, two young men storm out from one of the tents and goes into a hostile stance, brandishing their weapons.  <br>' +
          "<br> One of them is holding a large spear while the other's carrying a heavy revolver. <br><br>" +
          '<strong>Man with revolver:</strong> <em>' +
          "Hey fuckers, this place is occupied. Get lost or I'll blow your brains out! … Rebecca? What the hell? You… You made it out! Damn, girl.</em>" +
          '<br><br>',
      );
      if (t.rebwill >= 30) {
        html(
          ' Rebecca runs up to the young man and gives him a long, loving hug. <br><br><strong>' +
            "Rebecca:</strong> <em>Fuck. Will. You're still here! How the hell did you escape?</em><br><br>" +
            '<strong>Will:</strong> <em>' +
            "They were firing at us. We had no choice. (Long pause) I ran back to the camp, to Greg here and… That was it. I's just lucky. And I know … A fucking coward.</em>" +
            '<br><br><strong>Rebecca:</strong> <em>' +
            "Yeah, you're a fucking coward. But you're also alive. That's good enough for me. I'm not pissed. </em>" +
            '<br><br>' +
            ' Rebecca walks into the center of the camp, her gaze wandering between boxes of loot, old molded skins and the nomadic tents. <br>' +
            '<br><em>' +
            " So, what's going on? How about our stash? I need my share, man. I'm starting up a new life in Redhaven. I'm tired of all these fucking mosquitoes.</em>" +
            ' ',
        );
      } else {
        html(
          ' Rebecca walks up to the man with one of her hands raised, carefully not to get too taken away in front of her new Master. <br>' +
            '<br><strong>Rebecca:</strong> <em>' +
            "W… Will? You're alive. I'm so happy to see you. And Greg! Man, what… What happened?</em><br><br>" +
            ' Will, the one holding the revolver, runs up toward Rebecca and gives her a warm hug. <br><br>' +
            '<strong>Will:</strong> <em>' +
            "Fuck… I don’t know where to start. But that's not important. You're… You're back! And… Who are you travelling with? A new Westside Punk? (Laughter)</em>" +
            '<br><br>' +
            ' Rebecca hugs him back, in a polite way, while looking at you, her eyes searching for any strand of jealousy you might feel as her old friend embraces her. After five seconds, she pushes him away, gently, and speaks out: <br>' +
            '<br><strong>Rebecca:</strong> <em>' +
            "Will. I… I've joined the ranks of another… Crew. The Westside Punks is no more. I… I'm here for the stash. I need my share, okay? It's great to see you and all, but… Our crew is gone. It's not wise staying here. You're outnumbered against… Well, against everything, man.</em>" +
            ' ',
        );
      }
      html(
        '<br><br><strong>Will:</strong> <em>' +
          "Oh… That… The stash. Well, sorry to disappoint you but… It's gone. Stolen by the Fusiliers. Another crew of raiders who's calling the shots around here. They're almost a dozen men strong, and their leader's armed with a fucking automatic rifle. We could never defeat them. Not in a million years.</em>" +
          '<br>',
      );
    }
    text(' ');
    if (s.adpos === 2) {
      html(
        ' <strong>You:</strong> <em>' +
          "We should attack. Right away. With decent tactics raiders aren't that hard to defeat.</em><br><br>" +
          ' Will turns toward you and eyes your gear. <br><br><strong>Will:</strong> <em>' +
          "Ehm, okay. \"Friend\" of Rebecca. Sorry, I didn’t catch your name. You can count us out. Me and Greg are heading back through Blackfang any day now. We're aimin' for Greg's parents' farmhouse. I'm gonna settle down and live out my years as a peasant. Screw this life. I've had it.</em>" +
          '<br><br> Rebecca gives Will a wry smile. <br><br><strong>Rebecca:</strong> ',
      );
      el('em', {}, () => {
        if (t.rebwill >= 30) {
          text(
            "Well. You were always the pussy around here. I guess that's why you're still alive. Anyway, good luck. We might give it a shot. Me and Mr. ",
          );
          show(s.pcLastName, '$pcLastName');
          text(' here. At least he has some balls.');
        } else {
          text(
            "That's probably wise, William. I'm gonna take a shot at this, if Master decides to. We're talking about a lot of gold here. ",
          );
          t.mast = true;
        }
      });
      html('<br><br><strong>Will:</strong> ');
      el('em', {}, () => {
        if (t.mast === true) {
          text(
            'What? You calling another man "Master"? (Laughs) I guess that\'s what happen to girls endin\' up in a slave collar. Their spirits are broken. Okay, lead your dear Master to our old stash. I don’t care. ',
          );
        } else {
          text("Balls. Yeah. Maybe. But he's also a fool. Good luck. We'll be gone tomorrow.");
        }
      });
      html('<br><br>');
      include('Journal');
      text(' ');
      s.quest_reb = 2;
      text(' ');
    }
    text(' ');
    if (s.action2 === true && s.action2b !== true) {
      html(
        ' <strong>You:</strong> <em>' +
          'What is this? Rebecca? You speak of gold and take me on an expensive tour half-way across the Irendorian continent just so I can experience a ramshackle camp without any valuables? Explain yourself.</em>' +
          '<br><br><strong>Rebecca:</strong> ',
      );
      el('em', {}, () => {
        if (t.rebwill <= 29) {
          text(
            "I… I'm so sorry, Sir. I… Didn’t know my old… associates would be so… worthless. I hope I can make it up to you. I'm here if you need my skills.",
          );
        } else {
          text('Hey, come on, skip that attitude. I didn’t know they were so worthless.');
        }
      });
      html(
        '<br><br><strong>You:</strong> <em>' +
          "We'll see what I'll do about this. Anyway. We know the location of my stash. Maybe an attack is our only option. But I'll demand a lot from you. You'll be in the front line. Understood?</em>" +
          '<br><br><strong>Rebecca:</strong> <em>' +
          "You know I'm capable enough. Give me a chance to set this straight, okay.</em><br><br>" +
          " Rebecca's <strong>Willpower (-2)</strong> and <strong>Affection (-5)</strong>" +
          ' toward you have decreased! ',
      );
      s.npc.av2.willpower -= 2;
      text(' ');
      s.npc.av2.masterlove -= 5;
      text(' ');
      t.disa = true;
      text(' ');
      s.action2b = true;
      text(' ');
    }
    text(' ');
    if (s.adpos === 4) {
      html(
        ' <strong>You:</strong> <em>' +
          "We'll see about this. It sounds a bit dangerous. I have to say I'm very disappointed about all this. Anyway… What can you do. Life is as it is.</em>" +
          '<br><br><strong>Rebecca:</strong> ',
      );
      el('em', {}, () => {
        text('Yeah. Sorry, ');
        if (t.rebwill <= 29) {
          text('Master');
        } else {
          text('Man');
        }
        text('. I didn’t expect this.');
      });
      html("<br><br> Rebecca's <strong>Willpower (-3)</strong> has decreased! ");
      s.npc.av2.willpower -= 3;
      html('<br><br>');
      include('Journal');
      text(' ');
      s.quest_reb = 2;
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.scaving === 36) {
    text(' ');
    if (s.adpos === 0) {
      html(
        ' You search through the tents and main house belonging to the defeated raiders. <br><br>' +
          " They've obviously been successful: there are hundreds of rounds of ammunition lying around, including a heap of valuable merchandise. <br>" +
          '<br>' +
          ' Rebecca is also able to recover most of her old stash – consisting of several smaller golden bars from the "Lugundah Heist" a few years back. <br>' +
          '<br><strong>Rebecca:</strong> <em>' +
          "I guess that's it. The only thing still alive here are those nanite lamps.</em> ",
      );
      if (t.budhere === true) {
        html(
          '<br><br> Bud climbs one of the stairs and looks out over the surrounding area. <br><br><strong>' +
            "Bud:</strong> <em>This place is pretty rad. A classic raider's den. Bud likes it.</em> ",
        );
        if (t.anselhere === true) {
          html('<br><br><strong>Ansel:</strong> <em>Yeah. You should stay here, brother.</em> ');
        }
        text(' ');
      }
      html(
        '<br><br> Rebecca takes one last look through the fortress before returning back to you. <br><br>' +
          '<strong>Rebecca:</strong> ',
      );
      el('em', {}, () => {
        text('Most of it is still here. I owe you one for this, ');
        show(s.pcFirstName, '$pcFirstName');
        text('. What a conclusion.');
      });
      html(
        "<br><br> The girl's <strong>Respect (+5)</strong> and <strong>Affection (+2)</strong>" +
          ' toward you have increased! All her <strong>Anger</strong> and <strong>Defiance</strong>' +
          ' have also been cleared. ',
      );
      s.npc.av2.respect += 5;
      text(' ');
      s.npc.av2.masterlove += 2;
      text(' ');
    }
    text(' ');
    if (s.adpos === 1) {
      html(
        ' <strong> 45 units of Merchandise added to Inventory!<br>' +
          ' 125 cartridges (.30-06) added to Inventory!<br> 78 cartridges (7.62) added to Inventory!<br>' +
          ' 45 bullets (9mm) added to Inventory!<br> 2 tendstim combat injectors added to Inventory!<br>' +
          ' $450 added to Inventory!<br><br> 15 units of Gold added to Inventory! </strong>',
      );
      s.ownstima += 2;
      s.swag += 45;
      s.a306 += 125;
      s.a556 += 78;
      s.a9mm += 45;
      s.cash += 450;
      s.gold += 15;
      s.quest_reb = 5;
      html('<br><br><strong>Rebecca:</strong> ');
      el('em', {}, () => {
        if (s.cash >= 15000) {
          text('More valuables for our already thriving household!');
        } else {
          text("We're rich, man.");
        }
      });
      text(' ');
      if (t.budhere === true) {
        html("<br><br><strong>Bud:</strong> <em>I hope we're all gettin' a raise after this?</em> ");
      }
      html('<br><br>');
      include('MissionComp');
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.scaving === 37) {
    text(' ');
    if (s.action === 1) {
      text(" You're standing inside the Bank of Ikaanos. ");
    }
    text(' ');
    if (s.action === 0) {
      text(
        " You enter the great Bank of Ikaanos – a 250-year-old building erected during the first republic's most glorious days. ",
      );
      if (s.loan === undefined) {
        html("<br><br> You're able to take a loan here if your Influence is 2,000+. ");
      }
      text(' ');
      if (s.npc.av21.state === 0) {
        html(
          '<br><br>' +
            "There's also a freelance Accountant stationed here, Mr. Armand Blackford, who's looking for work at a household who can afford him.",
        );
      }
      text(' ');
      s.action = 1;
      text(' ');
    }
    text(' ');
    if (s.action === 2) {
      html(
        " You're able to take a one-time 200-day loan of $25,000.<br><br><strong>Current interest:</strong>" +
          ' 10.1%<br><strong>Daily sum:</strong> -$138<br>',
      );
    }
    text(' ');
    if (s.action === 3) {
      html('<br><div class="bigtex"> <center><strong>Loan bill singed!</strong></center> </div>');
      s.action = 1;
      s.write = true;
      s.loan = 200;
      s.cash += 25000;
    }
    text(' ');
  }
  text(' ');
  if (s.scaving === 38) {
    text('  ');
    if (s.action >= 1) {
      text(' ');
      if (s.event === 1 && s.action1 !== true) {
        text(" You're standing outside the great house of Ashbury. ");
        if (s.amsay4 === 1) {
          html(
            '<br><br><strong>Amelia:</strong> <em>' +
              'Look. There it is. … Not much has changed. I thought this place was deserted the first time I got here. I felt like a squatter. It was so rundown back then. I wonder how it looks now.</em>' +
              ' ',
          );
          if (s.effect === true) {
            audio('crows', 'volume', 0.8, 'play');
          }
          text(' ');
          delete s.amsay4;
          text(' ');
        }
        text(' ');
        t.entmansion = true;
        text(' ');
        s.pic = 15;
        text(' ');
      }
      text(' ');
      if (s.event === 1 && s.action1 === true) {
        text('  ');
        if (s.adpos === 0) {
          html(
            " You're standing in the hallway of Ashbury Manor. A large staircase leads up to a library and the house's three bedrooms. You can also continue forward into the dining hall.  <br>" +
              '<br>' +
              " There are many signs that the ground floor has been ransacked. You're probably not the first party who've reached the shores of Ashbury since Mr. Di Silvio perished five years ago. ",
          );
          s.isinhall = true;
          text(' ');
          if (s.amsay3 === 1) {
            html(
              '<br><br><strong>Amelia:</strong> <em>' +
                'Wow. This brings back so many memories. I was just 19 when I walked in here for the first time. Little did I know what awaited me. <br>' +
                '<br>' +
                " Alright, Master. I remember there's a special place somewhere around here on his premises. Something he called The Gate. Let's see if we can find any clues around here that might help us. </em>" +
                ' ',
            );
            if (t.rebhere === true) {
              html(
                '<br><br><strong>Rebecca:</strong> <em>' +
                  "Yo! We're probably not the first ones raidin' this place. Harrow Island is a popular target for pirates. Shit, I even know some gangs who've stayed here, livin' off strayed boats and ransacking all these old mansions that stand like mushrooms around here.</em>" +
                  ' ',
              );
            }
            text(' ');
            delete s.amsay3;
            text(' ');
          }
          text(' ');
          s.pic = 11;
          text(' ');
        }
        text(' ');
        if (s.adpos === 1) {
          text(' ');
          if (s.amloot1 !== 2) {
            text(' ');
            if (s.isinhall === true) {
              text(' You walk upstairs and enter a dilapidated library that completely dominates the top floor. ');
              delete s.isinhall;
              text(' ');
            } else {
              text(" You're inside a large, dilapidated library. ");
            }
            text(' ');
          }
          text(' ');
          if (s.amsay1 === 1) {
            html(
              '<br><br><strong>Amelia:</strong> <em>' +
                "Here we are. Mr. Di Silvio's most precious room. I don’t know how many long nights I spent in here with him. But every crack on the floor is as familiar as my own hands. …  </em>" +
                ' ',
            );
            delete s.amsay1;
            text(' ');
          }
          text(' ');
          if (s.amloot1 === 1) {
            html(
              '<br><br>' +
                ' Most of the books are too moist to be of any value, but there is at least one big ledger of interest lying on a workbench next to a large fireplace. The book has been shielded from decay by a fallen lampshade. Your eyes also catch a laminated work application standing proudly on the mantlepiece – like a family portrait. You recognize the young woman on the picture. ',
            );
          }
          text(' ');
          if (s.amloot1 === 2) {
            html(
              " <strong>Book (Mr. Di Silvio's journal) added to Clues and Discoveries!</strong><br><strong>" +
                "Paper (Amelia Stark's application) added to Clues and Discoveries!</strong><br><br><strong>" +
                'Amelia:</strong> <em>' +
                'OH BY THE MOONS! Don\'t look at that. Please. (Blushing) It\'s so embarrassing. Poorly written and so… childish. I spent my last savings on printing and mailing a bunch of those pictures to various… clients. That eventually made me end up here. Mr. Di Silvio called me "his catch" and always showed it to me when I complained or were too tired for his… depraved games. </em>' +
                ' ',
            );
            s.amloot1 = 3;
          }
          text(' ');
          s.pic = 12;
          text(' ');
        }
        text(' ');
        if (s.adpos === 2) {
          html(
            ' You search through the three bedrooms that dominate the upper floor together with the library.  <br>' +
              '<br>' +
              " You're hit by a gush of wind as you enter the last room. The wall in here has collapsed, fully inviting nature's elements, which have already begun to disintegrate the furniture and carpets of the upper floor.     <br>" +
              '<br>',
          );
          if (s.amsay5 === 1) {
            html(
              ' <strong>Amelia:</strong> <em>' +
                "This is my old bedroom. With such a nice view over Red River. But… I never spent much time in here other than when changing into all those apparels and harnesses Mr. Di Silvio gave me. … Strappers' Monday. Naked Thursdays. Formal Fridays. …</em>",
            );
            delete s.amsay5;
            html('<br><br>');
          }
          text(' ');
          if (s.amloot2 === 1) {
            html(
              ' Despite their many years of decay, all three rooms seem to have been recently pillaged by someone. <br>' +
                '<br> There might still be some loot here that could be of value, however. ',
            );
          }
          text(' ');
          if (s.amloot2 === 2) {
            html(' <strong>5 units of Cloth added to Inventory.</strong> ');
            s.cloth += 5;
            text(' ');
            s.amloot2 = 3;
          }
          text(' ');
          s.pic = 14;
          text(' ');
        }
        text(' ');
        if (s.adpos === 3) {
          text(' ');
          if (s.adpos2 !== 1) {
            text(' ');
            s.pic = 13;
            text(
              " You're standing inside the great hall of Ashbury. The echoes of lavish feasts and sophisticated dinners can almost be felt in the room's walls. This was many decades ago, however, from an age before Ashbury Manor fell into a state of disrepair; just like so many other great houses in the once-popular Red River Basin have done for the past century. ",
            );
            if (s.amsay2 === 1 && s.quest_amel === 4) {
              html(
                '<br><br><strong>Amelia:</strong> <em>' +
                  "I remember! Mr. Di Silvio had a safe in the room over there. He called it his cigar chamber. We spent so many nights in that place (long pause). Okay. Hmm… If you want to find any clues, that's probably where we should look. </em>" +
                  ' ',
              );
              delete s.amsay2;
              text(' ');
            }
            text(' ');
          } else {
            text(' ');
            s.pic = 18;
            html(
              ' You enter a large room that looks out toward Red River, sporting a fantastic view over the water and surrounding area. Far away in the horizon, the Avonmore islands lie like four knuckles sticking out above the waterline.  <br>' +
                '<br>' +
                " A large metal safe, looking like something out of a 1920s movie, dominates the wall opposite the door. Unfortunately, the safe is wide open, its door hanging loose after someone's forced himself into it. There are several broken tools lying scattered in the room. Whoever did this probably spent several days here working his way into Di Silvio's stash. <br>" +
                '<br><strong>Amelia:</strong> <em>' +
                "No. F… Damn! It's all gone… His cash. His gold. And that strange-looking key he always treated like it was a pet or something. I'm so sorry, Master. Thinking that this place would've been left alone while standing deserted for so many years. I… I deserve a punishment, if you should require it…</em>" +
                '<br><br>',
            );
            include('Journal');
            text(' ');
            s.quest_amel = 5;
            text(' ');
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.event === 2) {
        text(
          "  You're viewing a relatively intact gazebo, standing on a small hill overlooking the weed-infested yard behind the manor house. ",
        );
        s.pic = 16;
        text(' ');
      }
      text(' ');
      if (s.event === 3) {
        html(
          "  You're standing inside an old garage that's been partially rebuilt into a stable. Old metal and engine parts strewn across tables and lying forgotten in unused pens show that this building once housed <em>" +
            'automobiles</em> – the fabled transportation vehicles used by everyone before The Severance.  <br>' +
            '<br>',
        );
        if (s.amloot4 === 1) {
          text(
            'There\'s a lot of "good crap" in here that you know could sell for a few bucks at the market back home. ',
          );
          if (s.effect === true) {
            s.dooropen2 = true;
          }
        }
        text(' ');
        if (s.amloot4 === 2) {
          html(
            ' <strong> 15 units of Scrap metal added to Inventory.<br>' +
              ' 5 units of Merchandise added to Inventory.<br> 5 units of Gunpowder added to Inventory.<br>' +
              ' 1 Injector added to Inventory. </strong> ',
          );
          s.take = 1;
          text(' ');
          s.scrap += 15;
          s.swag += 5;
          s.gpow += 5;
          s.injectors += 1;
          text(' ');
          s.amloot4 = 3;
        }
        text(' ');
        s.pic = 17;
        text(' ');
      }
      text(' ');
      if (s.event === 4) {
        text('  ');
        s.pic = 21;
        text(' ');
        t.mani = true;
        text(' ');
        include('DiceRolls');
        text(' ');
        s.chance = s.manipulate;
        text(' ');
        s.chance -= s.skillroll;
        text(' ');
        if (s.crew <= 2) {
          s.chance -= 20;
        }
        text(' ');
        if (s.crew >= 4) {
          s.chance += 20;
        }
        text(' ');
        if (t.blackhere === true) {
          s.chance += 20;
        }
        text(' ');
        if (s.adpos === 0) {
          html(
            " You approach the gang of squatters that're currently occupying a large camp north of Ashbury Manor. <br>" +
              '<br>' +
              " An old man, sporting an impressive mustache, shouts out the moment you're spotted by one of his lookouts: <br>" +
              '<br><strong>Leader:</strong> ',
          );
          el('em', {}, () => {
            if (s.amelattack !== true) {
              text(
                "Hold it! What do ya want? This is our territory. Understood? There's plenty of room for drifters up north! … Leave, now.",
              );
            } else {
              text("Hey, boys! It's those raiders again. Get em'!");
            }
          });
          text(' ');
        }
        text(' ');
        if (s.adpos === 1 && s.adpos2 === 0) {
          html(
            ' <strong>You:</strong> <em>' +
              "Hey. Easy. We're just looking for something. A family heirloom. Maybe you've seen it. It's odd, like a strange electrical device. … I just need to take a look at whatever stuff you've looted from that mansion down there and we'll be on our way.</em>" +
              '<br><br> The man snarls and looks at his crew with a confident smile before responding: <br><br>',
          );
          if (t.rebhere !== true) {
            html(
              ' <strong>Leader:</strong> <em>' +
                "Alright, alright. I get it. Artifact seekers. But you gotta understand that you're talking to a businessman here, okay? <br>" +
                '<br>' +
                " We have some stuff we took from that abandoned place but it'll cost ya. A thousand silver dollars. Then it's all yours.</em>" +
                ' ',
            );
          } else {
            html(
              ' <strong>Leader:</strong> <em>' +
                "(Laughs) classic artifact seekers, I've… Wait? Rebecca?! What the hell you doin' with this city grunt? I thought you got caught after attackin' that slave trader?</em>" +
                '<br><br> Rebecca steps forward with a wide smile and responds: <br><br><strong>Rebecca:</strong>' +
                ' <em>' +
                "Haha. Old Ricky! What the hell? Are you still alive? Man, it's good to see you. … Yeah, got into some trouble but I'm all alive and relatively well now. … Hey, this is my new crew and we really need to take a look at all that stuff you've stolen. Okay? I let Adriana blow you that time when you visited our camp. You owe me one!</em>" +
                '<br><br><strong>Ricky:</strong> <em>' +
                "Haha. Anything for you, doll. Take it. It's alright. Damn, it's good to see you!</em><br><br>" +
                '<strong>Rebecca:</strong> <em>' +
                "Yeah. Same. Holler if you're in the city some day. So I know I should go out hunting for that bald head of yours.</em>" +
                '<br><br><strong>Ricky:</strong> <em>' +
                "Haha! Will do, doll. Will do. Alright. Here it is. We're heading back north in awhile but take yer time. This camp is your camp too.</em>" +
                ' ',
            );
          }
          text(' ');
        }
        text(' ');
        if (s.adpos2 === 1) {
          html('  <strong>You:</strong> ');
          el('em', {}, () => {
            text(
              "Here's what's gonna happen. I'm gonna go through all your stuff, take what I need and then return to my doings. Okay? If you have any objections, you can take it up with my friend here, Mr. ",
            );
            show(s.activeweapon, '$activeweapon');
            text('. Understood?');
          });
          html('<br><br>');
          if (s.chance >= 1) {
            text(' ');
            include('Success');
            html(
              '<br><br><strong>Leader:</strong> <em>' +
                'Haha. We got ourselves a funny guy here, lads. And I happen to like comedy. Alright, you have five minutes. </em>' +
                ' ',
            );
            if (t.blackhere === true) {
              html(
                '<br><br>' +
                  " The obviously shaken leader takes an extra look at Black Guard, judging that you're the wrong crew to mess with. ",
              );
            }
            text(' ');
            s.action10 = true;
            text(' ');
          }
          text(' ');
          if (s.chance <= 0) {
            text(' ');
            include('Fail');
            html(
              '<br><br><strong>Leader:</strong> <em>' +
                "And the bargaining has begun! Haha. Go ahead. If you wanna take that path, I'll enjoy looting your dead corpses once it's over. <br>" +
                '<br> I said $1,000. Pay. Now.</em> ',
            );
          }
          text('  ');
        }
        text(' ');
        if (s.adpos2 === 2) {
          text('  ');
          t.mani = true;
          text(' ');
          include('DiceRolls');
          text(' ');
          s.chance = s.manipulate;
          text(' ');
          s.chance -= s.skillroll;
          text(' ');
          s.chance -= 10;
          text(' ');
          if (s.mcpower >= 10) {
            s.chance += 10;
          }
          text(' ');
          if (s.mcpower >= 100) {
            s.chance += 30;
          }
          html(' <strong>You:</strong> ');
          el('em', {}, () => {
            if (s.action1 === true) {
              text(
                "Haha. Wasteland bargaining is tough! Alright, asshole, I'll give you $500. That's as far as I'll go.",
              );
            } else {
              text(
                "A thousand? For some knick-knacks and old cloth? No way. I'll give you $500. And that's still very generous. You caught me on a good day.",
              );
            }
          });
          html('<br><br>');
          if (s.chance >= 1) {
            text(' ');
            include('Success');
            html(
              '<br><br><strong>Leader:</strong> <em>' +
                "Haha. You're a funny guy. Maybe you should join my team? (smile) Alright. $500 it is. … Thanks. Here, take it! It's just crap anyway. </em>" +
                ' ',
            );
            s.action10 = true;
            text(' ');
            s.cash -= 500;
            text(' ');
          }
          text(' ');
          if (s.chance <= 0) {
            text(' ');
            include('Fail');
            html(
              '<br><br><strong>Leader:</strong> <em>' +
                "What part of 1,000 silver coins didn’t you understand? I'm losing my temper here, okay?</em> ",
            );
          }
          text('  ');
        }
        text(' ');
        if (s.adpos2 === 3) {
          text('  ');
          t.mani = true;
          text(' ');
          include('DiceRolls');
          text(' ');
          s.chance = s.manipulate;
          text(' ');
          s.chance -= s.skillroll;
          text(' ');
          s.chance -= 10;
          text(' ');
          if (s.mcpower >= 10) {
            s.chance += 10;
          }
          text(' ');
          if (s.mcpower >= 100) {
            s.chance += 30;
          }
          html(
            ' <strong>You:</strong> <em>' +
              "Alright, alright. But this is seriously over-priced. Here, have your damn gold and give me what you've stolen. Now.</em>" +
              '<br><br>' +
              ' The leader takes your silver with an even wider smile. Another crewmember brings out two large bags from one of the tents and hands them over to Amelia. <br>' +
              '<br><strong>Leader:</strong> <em>' +
              "Enjoy. There's probably something nice in there for the missus. … Alright, lads. Drinks are on me tonight! Let's return to the village and feast! </em>" +
              ' ',
          );
          s.action10 = true;
          text('  ');
        }
        text(' ');
        if (s.adpos2 === 4) {
          text(' ');
          el('strong', {}, () => {
            html(
              ' 12 units of Cloth added to Inventory.<br> 5 units of Scrap metal added to Inventory.<br>' +
                ' Holicron Key added to Inventory.<br><br><br><br>',
            );
            s.ownholicron = 1;
            s.cloth += 12;
            s.scrap += 5;
            s.quest_amel = 7;
          });
          html('<br><br>');
          include('Journal');
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.event === 5) {
        text('  ');
        if (s.adpos === 0) {
          text(' ');
          s.pic = 22;
          html(
            " You're standing in front of a massive durasteel gate with a tremendously reinforced opening mechanism. It would take an ion cannon from a space cruiser to blast through this door. <br>" +
              "<br> There's a key-socket made out of hardened nanite glass on the left side of the entrance. ",
          );
          if (s.amsay5 === 1) {
            text(' ');
            if (t.rebhere === true) {
              html('<br><br><strong>Rebecca:</strong> <em>Wooow… Fuck. The mother of all gates.</em> ');
            } else {
              text(' ');
              if (t.lovhere === true) {
                html(
                  '<br><br><strong>Lovisa:</strong> <em>' +
                    'This is… Incredible. The mother of all gates. Looks like the entrance to a 13th century French castle.</em>' +
                    ' ',
                );
              }
              text(' ');
            }
            text(' ');
            delete s.amsay5;
            text(' ');
          }
          text(' ');
          if (s.ownholicron === undefined) {
            html('<br><br> Unfortunately, you have no key available to open this door. ');
          }
          text(' ');
        }
        text(' ');
        if (s.adpos === 1) {
          html(
            ' You step into a large room with walls made of stone. This is indeed an old mausoleum, but the graves of long-forgotten noblemen are almost completely covered by hundreds of cables and computer hardware. <br>' +
              '<br>' +
              ' The snakelike web of wires feed into a large high-tech tube that looks like those old fusion converters Earthians once used to refine metal and other materials. ',
          );
          if (s.quest_amel === 7) {
            html(
              '<br><br><strong>Amelia:</strong> <em>' +
                "This is it! His… his project! His life's calling. And… And now, it's ou… it's yours, dear.</em><br>" +
                '<br>',
            );
            include('MissionComp');
            if (s.schem === undefined) {
              s.schem = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
            }
            s.schem[19] = 1;
            html(
              '<br><center><strong>Schematic: "Fusion gold" added!</strong></center><br><center> <em><strong>' +
                'You now have access to a unique crafting station (HARROW ISLAND SECTOR) that converts steel into precious metals.</strong>' +
                '</em> </center>',
            );
            s.quest_amel = 8;
          }
          text(' ');
          if (s.tech <= 29) {
            html(
              '<br><br><center><div class="red">Science skill too low!</div><br>' +
                ' You need a Science score of at least 30 to use this crafting bench!</center>',
            );
          }
          text(' ');
          s.pic = 19;
          text(' ');
        }
        text(' ');
      }
      text('  ');
    }
    text(' ');
    if (s.action === 0) {
      text(' ');
      s.action = 1;
      html(
        " You make land at the shores of Ashbury manor – an estate that's been sunk into neglect during the past 50 years. It was once owned by a Spheremaster banned to live on the surface of Raana after choosing the wrong side during the formation of The Second Republic back in the 2430s.  <br>" +
          '<br>' +
          " A thick forest, nurtured by the Red River, completely covers the shore but you're able to spot a huge building past the densely packed tree trunks up ahead. ",
      );
      if (s.quest_amel === 2) {
        html(
          "<br><br><strong>Amelia:</strong> <em>Alright. We're here, Master. <br><br>" +
            '  I left this place four years ago, or something close to that. But trust me, people passing by probably thought this house was abandoned even before I was born. Mr. Di Silvio never cared for his lands. All he ever indulged in was either me or those mind-altering mushrooms he used to forage in the woods up north. <br>' +
            '<br>' +
            " And… Remember that my time here was spend mostly down on my knees, or in the kitchen. I was also very young so… My hope is that you understand, Sir, that my memory is a bit foggy. We'll have to do some exploration to jolt my memory.  </em>" +
            ' ',
        );
        s.amloot1 = 1;
        text(' ');
        s.amloot2 = 1;
        text(' ');
        s.amloot3 = 1;
        text(' ');
        s.amloot4 = 1;
        text(' ');
        s.amsay1 = 1;
        text(' ');
        s.amsay2 = 1;
        text(' ');
        s.amsay3 = 1;
        text(' ');
        s.amsay4 = 1;
        text(' ');
        s.amsay5 = 1;
        text(' ');
        s.quest_amel = 3;
        text(' ');
      }
      text(' ');
      s.pic = 10;
      text(' ');
    }
    text(' ');
    if (s.event === 99) {
      html(
        " As you're just about to leave Ashbury Manor, you spot a loud crowd of men walking over the premises. They're equipped with a wide sortie of weapons which they're holding casually, signaling that they're probably used to a fight. <br>" +
          '<br> They stop at a nearby camp just outside the walls of Ashbury. <br><br><strong>Amelia:</strong>' +
          ' <em>' +
          "Raiders! Damn. It's probably the guys who've ransacked this place. Well, I'm not surprised. Again, I'm so sorry that I've pulled you into this.</em>" +
          ' ',
      );
      if (t.rebhere === true) {
        html("<br><br><strong>Rebecca:</strong> <em>Yeah, I've been smellin' raiders ever since I got here.</em> ");
      }
      html('<br><br><strong>NEW POI ADDED (Camp)!</strong>');
      t.seeraid = true;
      html('<br><br>');
      include('Journal');
      text(' ');
      s.quest_amel = 6;
      text(' ');
      s.pic = 20;
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.scaving === 39) {
    text(' ');
    t.mani = true;
    text(' ');
    include('DiceRolls');
    text(' ');
    s.chance = s.manipulate;
    text(' ');
    s.chance -= s.skillroll;
    text(' ');
    if (s.willpower >= 50) {
      s.chance += 15;
    }
    text(' ');
    s.chance += 20;
    text(' ');
    if (s.adpos === 0 && s.quest_tut <= 5) {
      text(' ');
      addmins(6);
      text(' ');
      s.daycount += 1;
      text(' ');
      s.ownrope += 2;
      html(
        ' You approach the gang of raiders known as "Red Devils", currently housing an abandoned shack in the water-infested areas close to Marston Swamps. One of them, a man in his 50s, gets up first, smiling dominantly as he notices Ansel. <br>' +
          '<br><strong>Thug:</strong> <em>' +
          "Hey everybody, it's Ansie-boy. (Laughs) He's back. And you brought reinforcements this time. How nice.</em>" +
          '<br><br><strong>Ansel:</strong> <em>' +
          "Yeah, that's right. I'm back. And you're gonna give me what's mine. With interest. I'm with the big boys now, got it, punk?</em>" +
          '<br><br><strong>Thug:</strong> <em>' +
          '(Laughs) Are you, Ansie? By the Moons! What have you been taking? </em><br><br>' +
          'The old man looks at his crew and gestures toward Ansel while saying: <br><br>',
      );
      el('em', {}, () => {
        text(" This guy's hilarious. ");
        if (s.masterage <= 24) {
          text("I can't say I'm that impressed by this youngster you're danglin' with. ");
        }
        if (s.masterage >= 45) {
          text("(Looks at you with a wry smile) and that geezer you're riding with looks older than I do!");
        }
        if (s.masterage >= 25 && s.masterage <= 34) {
          text(
            'So you found some half-decent nobody from Westside to travel with? Or did you pay him with a blowjob? Haha',
          );
        }
        text(" I'm not impressed, Ansie. Get lost, or I'll gut you like a fish. Understood?");
      });
      text(' ');
    }
    text(' ');
    if (s.adpos === 1) {
      html(
        '  <strong>You:</strong> <em>' +
          "Hey, calm down everybody. I think there's a way we can solve this, okay? There's no need for bloodshed or wasted ammunition. Let's act civilized. That young girl over there robbed Mr. Motte, if my suspicions are correct. She's a nice-looking piece of ass and my guess she was able to easily trick him. Shit happens. But Ansel's under my wings now, so I need you to respect my household by giving all his shit back.</em>" +
          '<br><br>',
      );
      if (s.chance >= 1) {
        text(' ');
        include('Success');
        html(
          '<br><br>' +
            ' Your dominant nature adds a flair of supremacy over the entire discussion, forcing the old thug to take a step back. <br>' +
            '<br> Your <strong>Manipulate skill (+1)</strong> has increased! ',
        );
        s.manipulate += 1;
        text(' ');
      }
      text(' ');
      if (s.chance <= 0) {
        text(' ');
        include('Fail');
        html("<br><br> You're unsuccessful in your attempt to gain an upper hand in the argument. ");
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 2) {
      html('  <strong>You;</strong> ');
      el('em', {}, () => {
        text(
          "Listen, punks. Mr. Ansel Motte here belongs to my household now. That means he's under my protection. If you don’t give his shit back, I'll make sure everyone knows what'll happen if you cross House ",
        );
        show(s.pcLastName, '$pcLastName');
        text('. By looking up the trees, where your intestines will hang as an example. Got it?');
      });
      html('<br><br>');
      if (s.chance >= 1) {
        text(' ');
        include('Success');
        html(
          '<br><br> Your threatening words force the old thug to take a step back. <br><br> Your <strong>' +
            'Manipulate skill (+1)</strong> has increased! ',
        );
        s.manipulate += 1;
        text(' ');
      }
      text(' ');
      if (s.chance <= 0) {
        text(' ');
        include('Fail');
        html('<br><br> Your words are unsuccessful in adding the flair of respect you hope they would. ');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos >= 1 && s.chance <= 0 && s.adpos <= 2) {
      html(
        '<br><br> Despite this, the old thug responds with a surprising offer: <br><br><em>' +
          "Alright, alright. Yes. I do believe we can work something out. I'm a civilized man. First off, my apologies. I didn’t mean to offend Mr. Motte's friends. Mae here, yeah, that's my girl. She acted alone. This was totally unsanctioned. And I think the proper way to clear this is by her showin' you how sorry she is. <br>" +
          '<br>' +
          " Mae! I want you to service this fine gentleman inside our house. You've been a bad girl! (sarcastic smile) </em>" +
          '<br><br><strong>Mae:</strong> ',
      );
      el('em', {}, () => {
        text("(Smiles back) Oh, I'd love to, boss. I haven’t tasted cock in a while. I'm getting' hungry here. ");
        if (s.masterage >= 40) {
          text('And I love older guys.');
        }
        text(' ');
      });
      html(
        '<br><br><strong>Thug:</strong> <em>' +
          "And Ansel, you and I can have a nice drink together while your friend finishes off inside that bitch's little mouth?</em>" +
          '<br><br><strong>Ansel:</strong> <em>Ehm, yeah. Fine by me!</em> <em> </em>',
      );
    }
    text(' ');
    if (s.adpos >= 1 && s.chance >= 1 && s.adpos <= 2) {
      html(
        '<br><br>' +
          " There's a flicker of genuine fear in the old thug's eyes, even if his general expression is impossible to read. His response shows that the words have gotten through, however: <br>" +
          '<br><em>' +
          " Alright. We didn’t mean to offend Mr. Motte's friends in any way. Mae over there, yeah, that's my girl. She acted alone. This was an unsanctioned robbery. Now, that bitch's gonna show how truly sorry she is. By taking Mr. Motte's friend's manjuice in her mouth. <br>" +
          '<br> Mae! Get over here and give this fine gentleman a blowjob. Inside our castle here. Now! <br>' +
          "<br> I'll go settle the score with Ansel in the meantime.  </em><br><br><strong>Ansel:</strong> <em>" +
          "Now that wasn’t so hard, was it? We're talking 20 well-polished golden coins. And batch of valuable ammo.</em>" +
          ' ',
      );
    }
    text(' ');
    if (s.adpos === 8) {
      html(
        ' The young woman takes you inside the abandoned shack and gestures to a spot right next to an old fire stove, where she falls to her knees. Framed pictures of long-gone families look at you through broken glass covers as she prepares herself. <br>' +
          '<br><strong>Mae:</strong> ',
      );
      el('em', {}, () => {
        text("This is gonna be so nice - for the both of us. I've had such a strange craving all day (smile). ");
        if (s.cock >= 2) {
          text(
            "(Eyes your crotch) And you look like a really, really big man. (Faint smile) This'll put 'little me' to the test. ",
          );
        }
        text(' ');
        if (s.masterage >= 40) {
          text("Okay, daddy. You're gonna show this young girl how an experienced man does it?");
        }
        text(' ');
      });
      text(' ');
    }
    text(' ');
    if (s.adpos === 3) {
      text(' ');
      addmins(30);
      text(' ');
      s.daycount += 5;
      html(
        ' The young woman removes all her clothes, obviously hoping that the blowjob will take less time if you have something young and sweet to look at while she gives attention to your hardon. <br>' +
          '<br>' +
          " Her tongue feels surprisingly warm as it slides in underneath your cockhead, which it works with a professional devotion right away. It's clear that you're not the first man this raider has serviced orally during her short lifetime. ",
      );
      if (s.masterfilth <= 19) {
        html(
          '<br><br>' +
            ' She moans from disgust when she notices that you haven’t washed for several days - but it doesn’t stop her from continuing her act. ',
        );
      }
      html(
        '<br><br>' +
          " The girl's eyes look up at you all the time, her hand gently squeezing and stroking your large ball-sack as she takes the manhood further and further down her throat. <br>" +
          '<br>' +
          " Even if you're able to prolong Mae's ordeal by holding your cum for over twenty minutes, the inevitable happens, suddenly and unexpectedly. <br>" +
          '<br><strong>You need to cum!</strong>  ',
      );
    }
    text(' ');
    if (s.adpos === 4) {
      text(' ');
      s.hascummed = true;
      text(' ');
      s.cumbuild = 0;
      text(' ');
      s.stampoints += 1;
      text(' ');
      if (s.load >= 3) {
        html(
          " There's no end to the jizm you dump inside her – five, eight, almost a dozen squirts, that completely fill the girl's mouth, causing her to moan from both disgust and surprise.  <br>" +
            '<br>' +
            " It's impossible for Mae to hold it all in, even if she tries to put up a good show – sticky trails of manjuice stream down over her breasts and soil the floor between her legs. She get's a couple of ounces down her belly, however, an amount still sufficient to squelch at least some hunger. <br>" +
            '<br><strong>Mae:</strong> <em>' +
            'Wow… (Cough) That… T… (Cough) That was insane. What are you? A cross between a human and a Beryll Ape? </em>' +
            ' ',
        );
      } else {
        html(
          " You dump a large, bubbling load right over the girl's tongue, which bathes around in the whitish mess for over a minute before you deem yourself finished and pull out. <br>" +
            '<br>' +
            " She swallows it with ease and gazes up at you, smiling. Tears and sweat have made her face moist due to the surprisingly long session. It almost looks like she's run a marathon.  <br>" +
            '<br><strong>Mae:</strong> <em>' +
            "Mmmh… You taste really good, Sir. Thanks for giving me something to eat (smile). I'm a poor girl, food is so expensive.</em>" +
            ' ',
        );
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 5) {
      text(' ');
      if (s.adpos2 === 1) {
        html(
          " You step out from the dilapidated shack, walking as if you're in a dream, satisfied and happy. <br>" +
            '<br> Ansel meets your eyes and is about to say something before the old thug cuts him off. <br><br>' +
            '<strong>Thug:</strong> <em>' +
            "There we go. All right, Sir? You've taught Mae a good lesson, I hope (smile). Now, it's Ansel's time to pay back what you owe Mae. The little session you had together inside that tent of yours was far from pleasant, Ansie. She said she only took what seemed fair for the things you put her through.</em>" +
            ' ',
        );
      }
      text(' ');
      if (s.adpos2 === 2) {
        html(
          ' <strong>You:</strong> <em>' +
            "No thanks, she's not my type. Besides, those teeth look dangerous. Haha.</em><br><br><strong>" +
            'Thug:</strong> <em>' +
            "Alright, fair enough. You got your offer but refused it. Her debt is paid. Now, it's time for Ansie here to pay back what he owns Mae. The little session inside that tent of yours was far from pleasant for the young lady. Okay? She just took what she thought was right, considerin' what you made her go though.  </em>" +
            ' ',
        );
      }
      html(
        '<br><br><strong>Ansel:</strong> <em>' +
          'Hey, what the hell? She said I could do anything to her! I just wanted some fun!</em><br><br>' +
          "<strong>Thug:</strong> <em>(Laughs) Ansie... Ansie, you never learn, do you? ...Guys! Get 'em!</em>" +
          '<br><br>' +
          " You're caught completely off guard as the raiders suddenly spring into action. Before you can even think of a response, several of them draw their weapons and charge toward you, shouting threats and obscenities. ",
      );
    }
    text(' ');
    if (s.quest_tut === 6) {
      text(' ');
      s.pic = 17;
      html(
        ' You have defeated the raiders after a vicious fight that might pull the attention of other nearby gangs. <br>' +
          '<br><strong>Ansel:</strong> <em>' +
          'Thanks, brother. We did it! And I got my stuff back. You can keep the rest of what you looted. (Laughs) Free of charge.  <br>' +
          '<br>' +
          " Alright, I think we need to split before all of Marston Swamp wakes up. Also, take my ammo. We might need it further down the road now that we're cruising' together again. <br>" +
          '<br>' +
          " I got another assignment for us once we're back. Just speak to me when you're ready and I'll fill you in.</em>" +
          '<br><br><em>' +
          " Oh, and did we manage to knock that bitch out without killing her? I'd love to see her as a floor crawler back at our place. She deserves it. If she's dead, fine. Ikaanos has plenty of young, good-lookin' girls. </em>" +
          '<br><br><strong>31 bullets (9mm) added to Inventory!</strong>',
      );
      s.take = 1;
      s.a9mm += 31;
      html('<br><br>');
      include('Journal');
      text(' ');
    }
    text(' ');
    if (s.quest_tut === 7) {
      text(' ');
      s.pic = 17;
      html(
        ' <strong>Ansel:</strong> <em>' +
          "Damn. This is what I'm talking about. We need to grow in strength. Improve our numbers. Okay. I'll leave this for now. Better run than die, right? <br>" +
          '<br>' +
          " Anyway, speaking of improving ourselves. I got another assignment of us once we're back. If you want to hear it. Just speak to me when you're ready and I'll fill you in. </em>",
      );
      s.quest_tut = 6;
      html('<br><br><strong>Journal updated!</strong> ');
    }
    text(' ');
  }
  text(' ');
  if (s.scaving === 40) {
    text(' ');
    s.pic = 18;
    text(' ');
    t.speout = 4;
    text(' ');
    if (s.adpos === 0) {
      text(' ');
      if (s.action === 1) {
        text(" You're standing inside Belial Guns Weapon Store. ");
        if (s.deliv >= 1) {
          if (s.effect === true) {
            text(' ');
            audio('complete', 'volume', 0.8, 'play');
            text(' ');
          }
          html('<br><br><center><strong> TASK COMPLETED!<br> Cash added to Inventory! </strong></center>');
          delete s.deliv;
        }
        text(' ');
      }
      text(' ');
      if (s.action === 0) {
        text(
          ' You enter Belial Guns through a reinforced wooden door. The store consists of two smaller pre-severance buildings that form one big, open room that makes out the vendor area.  ',
        );
        if (s.quest_tut === 8) {
          html(
            '<br><br>' +
              " The store's owner, Randy Belial, is a local celebrity down in Stokke Hills; a pillar in the tiny community of 100-150 people that try to return this district to its former glory, before the raiders took over. <br>" +
              '<br><strong>Randy:</strong> <em>' +
              "Welcome to Belial Guns! How can I help you? We're just setting up shop here but I might have some items for sale if you're lookin' for simpler weapons.  <br>" +
              '<br>' +
              " Wait! Ansel, is that you? Haha, you're not as pale as last time I saw you. That's good news! How are you doing?</em>" +
              '<br><br><strong>Ansel:</strong> ',
          );
          el('em', {}, () => {
            text(
              'Randy! My man! Well, things are great. I\'m sort of a "Captain of the guards" up at Redhaven now. Ehm… Anyway, and this here\'s my boss, Lord ',
            );
            show(s.pcLastName, '$pcLastName');
            text(". He's interested in supplying your store with weapons. So… I thought I'd introduce you to him.");
          });
          html(
            '<br><br><strong>Randy:</strong> <em>' +
              "Alright, sure. I need both blades and crossbows. Will pay good for batches of 20. Doesn’t matter if you throw some loot into it all, but please wipe away the blood before you hand em' over, okay? </em>" +
              '<br><br><strong>TASK ADDED: deliver 20 combat knives (+$2000).<br></strong>  <strong>' +
              'TASK ADDED: deliver 10 swords (+$2000).<br></strong> <strong>' +
              'TASK ADDED: deliver 20 crossbows (+$2400).<br></strong>',
          );
          if (s.effect === true) {
            text(' ');
            audio('missiontake', 'volume', 0.8, 'play');
            text(' ');
          }
          html('<br><strong>Journal updated!</strong> ');
          s.beltask1 = 1;
          text(' ');
          s.beltask2 = 1;
          text(' ');
          s.beltask3 = 1;
          text(' ');
          s.quest_tut = 9;
          text(' ');
          t.st = true;
          text(' ');
        }
        text(' ');
        s.action = 1;
        text(' ');
      }
      text(' ');
      if (s.quest_tut >= 9 && t.st !== true) {
        html('<br><br>');
        if (s.beltask1 === 1) {
          html('<strong>ACTIVE TASK: deliver 20 combat knives (+$2000).<br></strong> ');
        }
        text(' ');
        if (s.beltask2 === 1) {
          html('<strong>ACTIVE TASK: deliver 10 swords (+$2000).<br></strong>');
        }
        text(' ');
        if (s.beltask3 === 1) {
          html('<strong>ACTIVE TASK: deliver 20 crossbows (+$2400).<br></strong>');
        }
        text(' ');
      }
      text('  ');
    }
    text(' ');
    if (s.adpos === 1) {
      el('div', { class: 'storybox' }, () => {
        el('div', { class: 'row' }, () => {
          el('div', { class: 'resholder lighthover' }, () => {
            action(
              () => {
                image(s.imgpath + '/Stuff/gpowbutt.png');
              },
              () => {
                text(' \t');
                goto('Scaving');
                text(' \t');
                s.event = 3;
                text(' ');
              },
            );
          });
          el('div', { class: 'resholder lighthover' }, () => {
            action(
              () => {
                image(s.imgpath + '/Stuff/steelbutt.png');
              },
              () => {
                text(' \t');
                goto('Scaving');
                text(' \t');
                s.event = 4;
                text(' ');
              },
            );
          });
          el('div', { class: 'resholder lighthover' }, () => {
            action(
              () => {
                image(s.imgpath + '/Stuff/connectbutt.png');
              },
              () => {
                text(' \t');
                goto('Scaving');
                text(' \t');
                s.event = 5;
                text(' ');
              },
            );
          });
          el('div', { class: 'resholder lighthover' }, () => {
            action(
              () => {
                image(s.imgpath + '/Stuff/woodbutt.png');
              },
              () => {
                text(' \t');
                goto('Scaving');
                text(' \t');
                s.event = 6;
                text(' ');
              },
            );
          });
        });
      });
    }
    text(' ');
    if (s.adpos === 2) {
      text(' ');
      s.beltask4 = 1;
      html(
        ' <strong>You:</strong> <em>' +
          'Hey, Mr. Belial! I enjoyed working for you. Are there any more assignments you need help with?</em>' +
          '<br><br><strong>Belial:</strong> <em>' +
          "Well. I got another order from Stokke Hills militia, if you think you're up for it? They need handguns. Real weapons. I'm almost outta gold here so I can't offer much I'm afraid. <br>" +
          '<br>' +
          " I do have one suggestion, however. If you supply me with twenty-five 9mm pistols, I'll give you a permanent investment revenue from my store. $60 per day, delivered to your house. <br>" +
          '<br>' +
          ' After that, my store will be up and running. That means I can personally guarantee your promised revenue.   </em>' +
          '<br><br><strong>TASK ADDED: deliver 25 pistols (+$60/day).<br></strong> ',
      );
    }
    text(' ');
    if (s.adpos === 3) {
      html(' <strong>TASK COMPLETED!</strong><br><br>');
      s.beltask4 = 2;
      s.take = 1;
      html(
        '<strong>Belial:</strong> <em>' +
          "Thank you, Sir. These will be perfect. As promised, I'll give you 40 silver dollars per day starting right away. <br>" +
          '<br>Oh, did we say $60? Hmm, that was overly-generous of me. Alright, sixty it is.</em><br><br>',
      );
      t.credgain = 50;
      s.quest_tut = 10;
      include('MissionComp');
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.scaving === 42) {
    text(' ');
    if (s.furryday === 5) {
      text(
        " The tribalist woman, covered in lubricants from head to toe, throws her body with a determination that clearly shows her rage; she looks like a caged tiger trying to escape from her prison. It would be all in vain, however, as Furry's powerful goons have their eyes fixed on every one of their Master's valuable possessions. ",
      );
      if (t.anselhere === true && t.budhere === true) {
        html(
          '<br><br>' +
            " You notice Ansel and Bud Walton hanging out near the bar, enjoying the lively atmosphere of Furry's Tavern while looking at Valery Borsow's shimmering body. Both men seem to have settled comfortably into their new lives as your followers. They're laughing, exchanging insults and occasionally commenting on the women passing by. <br>" +
            '<br>',
        );
        t.ran = random(1, 10);
        html('<strong>Ansel:</strong> ');
        el('em', {}, () => {
          text(' ');
          if (t.ran === 1) {
            text("(Grins) You know, brother, I never thought we'd end up working for the same guy. Guess ");
            show(s.pcFirstName, '$pcFirstName');
            text(' has a soft spot for useless bastards.');
          }
          text(' ');
          if (t.ran === 2) {
            html(
              "(Friendly elbow) Hey, Bud! See that girl over there? Been smiling at you all evening. Either she likes you or she's never seen a face that ugly before. I could do her. She's young enough. Yeah, I like em <em>" +
                'really</em> young, if you know what I mean.',
            );
          }
          text(' ');
          if (t.ran === 3) {
            text(
              "(Laughs) Furry's Tavern, brother! Good beer, pretty girls and enough drunk idiots in here to make both o' us to look respectable. Fucking paradise!",
            );
          }
          text(' ');
          if (t.ran === 4) {
            text('You know what I like about working for ');
            show(s.pcFirstName, '$pcFirstName');
            text(
              ', brother? Got a roof over my head, food in my belly… and most importantly… cash, so I can score more girls.',
            );
          }
          text(' ');
          if (t.ran === 5) {
            text(
              "(Nods toward a passing waitress) Damn, brother. Look at that one. Think she'd come over if I offered to buy her a drink? Can't be a month above 18. Damn, look at that tight ass…",
            );
          }
          text(' ');
          if (t.ran === 6) {
            text(
              "(Chuckles) Remember when we used to scrape together enough rannics for one lousy bottle? Now look at us, brother. Two respectable gentlemen drinking at Furry's!",
            );
          }
          text(' ');
          if (t.ran === 7) {
            text(
              'Hey, Budmeister! You ever notice how the girls here always seem to disappear whenever you start talking? Must be some kinda Dagosa magic.',
            );
          }
          text(' ');
          if (t.ran === 8) {
            text(
              "(Raises his mug) Here's to our boss, brother. May he keep paying us enough to drink ourselves stupid - and never find out how much time we spend doing it!",
            );
          }
          text(' ');
          if (t.ran === 9) {
            text(
              '(Grins) I tell you, Bud, this place would be perfect if the beer was free and the girls were a little less picky. Especially when it comes to ugly bastards like us.',
            );
          }
          text(' ');
          if (t.ran === 10) {
            text(
              "(Laughs) You know, brother, I think Furry should hire you to clean the floors. You've already got the face of a fucking broomstick.",
            );
          }
          text(' ');
        });
        html('<br><br><strong>Bud:</strong> ');
        el('em', {}, () => {
          text(' ');
          if (t.ran === 1) {
            text(
              "(Bursts out laughing) HA! Speak for yourself, bro! The Budmeister's a valuable fuckin' asset. You're just here 'cause the boss felt sorry for some homeless caveman.",
            );
          }
          text(' ');
          if (t.ran === 2) {
            text(
              "(Looks over his shoulder) Where, bro? Which one? Shit, don't mess with me, yo! I been working on my charm all night. This could be my lucky break.",
            );
          }
          text(' ');
          if (t.ran === 3) {
            text(
              "(Raises his mug) Hell yeah, bro! Furry's is the place to be. Even the beer tastes better when you're surrounded by fine ladies.",
            );
          }
          text(' ');
          if (t.ran === 4) {
            text(
              "(Grins) Damn right, bro! Bossman's got a good thing goin'. Better than livin' in that shitty tent of yours, huh? (Laughs) Although bet you still miss the rats keeping your feet warm.",
            );
          }
          text(' ');
          if (t.ran === 5) {
            text(
              "(Snickers) Her? Bro, she wouldn't touch you with a ten-foot pole. But hey, buy her a drink anyway. Maybe she'll bring a friend for the Budmeister.",
            );
          }
          text(' ');
          if (t.ran === 6) {
            text(
              "(Laughs) Respectable? Shit, bro, speak for yourself. I'm a goddamn legend around here. You're just some old scavver who got lucky and found himself a proper job. I'm a member of House Walton. Rmember who you're fucking talking to, man.",
            );
          }
          text(' ');
          if (t.ran === 7) {
            text(
              "(Waves dismissively) Nah, bro, that's strategy! Gotta let 'em play hard to get, yo. You wouldn't understand. You're not like ",
            );
            show(s.pcFirstName, '$pcFirstName');
            text(' and me.');
          }
          text(' ');
          if (t.ran === 8) {
            text('(Lifts his mug) To ');
            show(s.pcFirstName, '$pcFirstName');
            text(', yo. ');
            if (s.npc.av30.masterlove >= 50) {
              text('Best damn boss in Ikaanos!');
            } else {
              text("A good boss, even if he's a bit too occupied with himself.");
            }
          }
          text(' ');
          if (t.ran === 9) {
            text(
              '(Laughs) Picky? Nah, bro… You just gotta have the right moves. Watch the Budmeister work his magic tonight. Might even teach your ugly ass a trick or two, yo.',
            );
          }
          text(' ');
          if (t.ran === 10) {
            text(
              "HA! That's rich comin' from you, bro. Furry could hang your face over the entrance and scare away half the customers. Shit, he'd probably have to pay people to come in!",
            );
          }
          text(' ');
        });
        html(
          '<br><br>' +
            " The two men burst into another round of laughter, clinking their mugs together before returning to their drinks. Whatever insults they throw at each other, it's obvious that Ansel and Bud enjoy each other's company. Their occasional glances toward the tavern's female patrons also suggest that the evening's 'entertainment' is far from over. ",
        );
      }
      text(' ');
      if (t.anselhere === true && s.npc.av30.state === 0) {
        html(
          '<br><br>' +
            " You also notice how Ansel is hanging around with Bud Walton, another familiar face who's come to watch Valerie. They know each other well, trading insults, laughing and occasionally shoving each other like old drinking buddies. <br>" +
            '<br>',
        );
        t.ran = random(1, 10);
        html('<strong>Ansel:</strong> ');
        el('em', {}, () => {
          text(' ');
          if (t.ran === 1) {
            text(
              "(Laughs) Never thought I'd see an ugly bastard like you here, brother. They letting anyone through the doors these days?",
            );
          }
          text(' ');
          if (t.ran === 2) {
            text(
              "(Friendly elbow) You're usually up this early, you lazy fucker? Thought you slept until noon and spent the rest of the day scratching your balls.",
            );
          }
          text(' ');
          if (t.ran === 3) {
            text(
              "(Grins) This girl's WILD, brother. Damn, I wish I had more money. I'd be throwing dollars around like some fucking Em city nobleman.",
            );
          }
          text(' ');
          if (t.ran === 4) {
            text(
              "(Slaps Bud's shoulder) Bud Walton! The biggest bullshitter in all of Ikaanos! Still telling people you're some famous ladies' man?",
            );
          }
          text(' ');
          if (t.ran === 5) {
            text(
              "Hey, brother! You still owe me twenty raanics from that dice game. Don't think I've forgotten just because your ugly face makes me laugh.",
            );
          }
          text(' ');
          if (t.ran === 6) {
            text(
              '(Chuckles) Look at you, brother. All dressed up for the occasion. Did you steal those clothes from some dead drunk?',
            );
          }
          text(' ');
          if (t.ran === 7) {
            text(
              "I swear, Bud, if staring at pretty girls paid raanics, you'd be the richest fucker in Crystal Heights by now.",
            );
          }
          text(' ');
          if (t.ran === 8) {
            text(
              "(Grins) You know, brother, there's something about this place that makes me feel young again. Too bad looking at you makes me feel fucking ancient.",
            );
          }
          text(' ');
          if (t.ran === 9) {
            text(
              'Hey, Budmeister! You ever actually talked to one of these girls, or do you just stand around drooling until someone kicks you out?',
            );
          }
          text(' ');
          if (t.ran === 10) {
            text('(Laughs) There he is! I could smell your cheap booze from across the room, brother.');
          }
          text(' ');
        });
        html('<br><br><strong>Bud:</strong> ');
        el('em', {}, () => {
          text(' ');
          if (t.ran === 1) {
            text("(Laughs loudly) HA! Budmeister's always here, yo. This is my place!");
            if (s.npc.av30.daysa >= 5) {
              text(" Well, unless I'm hangin' with ");
              show(s.pcFirstName, '$pcFirstName');
              text(' over at his crib.');
            }
            text(" You just jealous 'cause the ladies like me better!");
          }
          text(' ');
          if (t.ran === 2) {
            text(
              "(Grins) Well, at least I ain't livin' in some stupid fucking tent, yo! Bet the rats charge you rent and shit!",
            );
          }
          text(' ');
          if (t.ran === 3) {
            text("Hell yeah, bro! Valerie's somethin' else, yo. Place gets ten times more rad when she's around.");
          }
          text(' ');
          if (t.ran === 4) {
            text(
              "(Spreads his arms) Famous? Nah, bro. LEGENDARY! The Budmeister's got a reputation to maintain, yo. Not my fault you got the charm of a dead wrool cat.",
            );
          }
          text(' ');
          if (t.ran === 5) {
            text(
              "(Laughs) Twenty dollars? Shit, bro, I thought that was a donation to the Budmeister's Emergency Beer Fund. (Laughs) You some kinda charity hater now?",
            );
          }
          text(' ');
          if (t.ran === 6) {
            text(
              "(Looks down at his clothes) Hey, this is premium shit, yo! Real classy from Amber Mall! Wouldn't expect some tent-dwelling caveman like you to understand fashion.",
            );
          }
          text(' ');
          if (t.ran === 7) {
            text(
              "(Snickers) HA. Well, at least I appreciate a young, beautiful girl. (Claps Ansel's shoulder) I'm no wrool fucker like you, bro.",
            );
          }
          text(' ');
          if (t.ran === 8) {
            text(
              "(Laughs) Ancient? Bro, you already look like some old scavver who crawled outta a pipe in Stokke Hills. I'm surprised they even let you in with that ugly face of yours. ",
            );
          }
          text(' ');
          if (t.ran === 9) {
            text(
              "(Grins) Hey, don't underestimate the Budmeister, yo. I'm just waitin' for the right moment. It's called strategy, bro. Look it up sometime!",
            );
          }
          text(' ');
          if (t.ran === 10) {
            text(
              "(Raises an imaginary glass) That's the sweet smell of success, bro. You wouldn't recognize it, livin' out there in the dirt and all. Besides, cheap booze tastes just as good when you're drunk! (Whispers) Oh, wait, you're back with Mr. ",
            );
            show(s.pcLastName, '$pcLastName');
            text("? How's things there? ");
          }
          text(' ');
        });
        html(
          '<br><br>' +
            " Their exchange ends in another round of laughter, with Ansel shaking his head and Bud grinning proudly at his own jokes. Despite the constant insults, there's an obvious warmth between the two men. <br>" +
            '<br><strong>Bud Walton</strong>' +
            " is currently available for hire over at Walton's Gunstore here in Redhaven.  ",
        );
      }
      text(' ');
    }
    text(' ');
    if (s.furryday === 2) {
      text(' ');
      s.pic = 22;
      text(' ');
      addmins(30);
      text(' ');
      s.daycount += 5;
      text(' ');
      s.hascummed = true;
      text(' ');
      s.cumbuild = 0;
      text(' ');
      if (s.weatherroll <= 5) {
        text(
          " Not wanting to miss out on tonight's free entertainment, you jump right into the action and grab two tired girls, ",
        );
        include('RanGirl');
        show(t.name, '_name');
        text(' and ');
        include('RanGirl');
        text(' ');
        show(t.name, '_name');
        html(
          ', who have no other choice than to start working your hardon with their already cum-soaked lips. <br>' +
            '<br> Roughly twenty minutes later, you dump your ',
        );
        if (s.load >= 2) {
          text('massive');
        }
        text(' load in ');
        show(t.name, '_name');
        text(
          "'s mouth; almost expecting a thank you from the shivering girl as she gulps it down like a desert wanderer who tastes water for the first time in days. ",
        );
      } else {
        html(
          ' While enjoying your free beer, you also feel you want some free entertainment – all at the expense of the generous Mr. Furry.  <br>' +
            '<br>',
        );
        include('RanGirl');
        text(' After getting the attention of a nearby floor crawler, a tired girl, ');
        show(t.name, '_name');
        html(
          ", moves underneath your table and start massaging your ballsack with well-practiced strokes. Five minutes later, her lips are wrapped around the root of your cock, taking the thing like it's the most natural thing in the world. <br>" +
            '<br>' +
            " You become completely derailed by the girl's slithering tongue and her tear-soaked eyes that look up at you all the time, forcing you to pause any interactions you had with your acquaintances.   <br>" +
            '<br>' +
            ' Fortunately, it only takes ten minutes for her work to bear juice, which she gulps down with a smile on her face before moving on to the next customer. ',
        );
      }
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.scaving === 43) {
    text(' ');
    if (s.adpos === 0) {
      text(' ');
      s.pic = 45;
      text(' What do you want to ask Professor Hemme about? ');
    }
    text(' ');
    if (s.adpos === 1 && s.adpos2 === 0 && s.adpos3 === 0) {
      text(' ');
      s.pic = 46;
      html(
        " You find Professor Hemme in a large alcove close to the library, where he's busy admiring some paintings done by a former student. <br>" +
          '<br><strong>Hemme:</strong> <em>Yes? What is it?</em><br><br><strong>You:</strong> ',
      );
      el('em', {}, () => {
        text('Professor Hemme. ');
        if (s.aca_work >= 1) {
          text(
            "My esteemed colleague. Well, I'll be honest. I'm here on a matter that is unrelated to our professional titles.",
          );
        } else {
          text("My name's Mr. ");
          show(s.pcLastName, '$pcLastName');
          text(", I don’t know if you've heard about me but I live relatively close by.");
        }
        html(
          '<br><br>' +
            " I'll get right to the point. I'm looking for a girl that went missing months ago. Adrienne Keller. You had responsibility for her when she... disappeared. I just want to get all the details one more time. See if Skyguard missed anything in their investigation.",
        );
      });
      html(
        '<br><br>' +
          " Professor Hemme's eyes get a shimmer of sadness as you mention the girl's name. He responds after a moment of thoughtful silence: <br>" +
          '<br>',
      );
      el('em', {}, () => {
        if (s.aca_work >= 1) {
          text('Professor ');
          show(s.pcLastName, '$pcLastName');
          text('… ');
        } else {
          text('Mr. ');
          show(s.pcLastName, '$pcLastName');
          text('…');
        }
        text(
          ' I… I don’t know if I should talk to you about this. But you mentioned "an investigation"? There was never any investigation. Such a sad story, really. A 17-year-old girl from an established household. Just… gone. Like that. I do not recall anything similar happening here for my entire … 30 years of working as a lecturer. Lower-class kids disappear all the time but in Whitehaven and Emerald City? Parents guard their kids like prized possessions. Especially if they have girls. And Skyguard did nothing, which was very odd.',
        );
      });
      html(
        '<br><br><strong>Michelle:</strong> <em>' +
          "I know. Why didn’t Skyguard act? Oh. I'm Miss Wolfe, if you remember me, Professor? Adrienne was one of my best friends. </em>" +
          '<br><br><strong>Hemme:</strong> <em>' +
          "Miss Wolfe. Yes. I do remember you. Quite vividly. The witch's apprentice, right? Hmm… Okay. Well, you tell me? What kind of question is that? Maybe they had better things to do? Or maybe they were bought by someone to keep quiet? Or maybe it was the Skyguard themselves? Miss Keller's fate remains as much a mystery as the inner core of Raana is to us primitive humans – and there's no hope we'll ever discover its secrets as we dig ourselves deeper and deeper into depravity, slowly losing the decency we once had. … Alright. I need to head back. Was there anything else?</em>" +
          ' ',
      );
    }
    text(' ');
    if (s.adpos2 === 1 && s.taye === undefined) {
      html(
        ' <strong>You:</strong> <em>' +
          'In either case - Michelle here is really worried about her friend and I seem to detect a notion of worry in you as well, Professor Hemme. Would it be… possible to gain access to her room? So we could make a more thorough investigation?</em>' +
          '<br><br> Professor Hemme lets out a long sigh before responding: <br><br>',
      );
      el('em', {}, () => {
        if (s.aca_work >= 1) {
          text(
            'You are a professor at this Academy, so I guess walking around in the dorms wouldn’t raise too much attention. Well, okay. You have my blessing. ',
          );
        } else {
          text("Ehm… I don’t know if it's such a good idea, Mr. ");
          show(s.pcLastName, '$pcLastName');
          text(
            ". You're not associated with the Academy. A grown man stumbling into a dormitory for teenage girls? Might be a little suspicious. However, if you were there together with Miss Wolfe, your presence might be less, ehm, eye-catching if you know what I mean. Under those conditions, you'd have my blessing. But make it quick. Okay?",
          );
        }
        html("<br><br> She shares, or shared, a double room with another lassie. Chamber 46. Girls' dorm. ");
      });
      html('<br><br><strong>Journal updated!</strong> ');
      s.quest_miche = 3;
      text(' ');
      s.taye = 1;
      text(' ');
    }
    text(' ');
    if (s.adpos3 === 1 && s.taye2 === undefined) {
      html(
        ' <strong>You:</strong> <em>What can you tell me about her patron?</em><br><br><strong>' +
          'Hemme:</strong> <em>' +
          "Oh, tragic story, really. Parents were involved with that uprising in -88 somehow. A big mess. Her uncle runs the show now. Don’t know where he is at the moment. Didn’t hear from him after Miss Keller vanished. A proper gentleman, however. I've met him on a few occasions.</em>" +
          ' ',
      );
      s.taye2 = 1;
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.scaving === 44) {
    text(' ');
    s.clueshow = true;
    text(' ');
    if (s.quest_miche >= 4) {
      t.clue1 = 2;
      t.settut = 210;
    }
    text(' ');
    if (s.quest_miche === 5) {
      text(' ');
      if (s.adpos3 === 0) {
        text(' ');
        addmins(18);
        text(' ');
        s.daycount += 3;
        text(' ');
        s.pic = 49;
        html(
          ' As you exit chamber 46 and start walking through the corridor, a young girl suddenly moves up toward you. <br>' +
            '<br><strong>Girl:</strong> <em>Michelle? Is that you? W… What are you doing here?</em><br><br>' +
            '<strong>Michelle:</strong> ',
        );
        el('em', {}, () => {
          html(
            "Oh, Faye! How nice to see you. You're taller than last time I saw you. Well, ehm… We… We're here to investigate what happened to Adrienne. <br>" +
              '<br> Oh, this is Mr. ',
          );
          show(s.pcLastName, '$pcLastName');
          text(', my Mas… My… patron. Mr. ');
          show(s.pcLastName, '$pcLastName');
          text(", this is Faye, Adrienne's old roommate.");
        });
        html(
          '<br><br> The girl nods politely. Her mother, or Master, has obviously done a good job. <br><br>' +
            '<strong>Faye:</strong> ',
        );
        el('em', {}, () => {
          text('Mr. ');
          show(s.pcLastName, '$pcLastName');
          text(
            ". Nice to meet you. … Yeah. I miss her. I really do. (Whisper) But she's gone. Forever. There's no point in looking. But you didn’t hear it from me! Understood?",
          );
        });
        text(' ');
      }
      text(' ');
      if (s.adpos3 === 1) {
        html(
          ' <strong>You:</strong> <em>' +
            'Hey, hey. Wait a second. You know something? Please. Whatever you say to me will be kept a secret, okay? Michelle swears on it too.</em>' +
            "<br><br><strong>Michelle:</strong> <em>Yeah, come on Faye, we're all friends here, okay?</em><br>" +
            '<br>' +
            ' The girl looks over her shoulder, nervously, searching for any potential eavesdroppers. She then turns her head and looks up at you.  <br>' +
            '<br><strong>Faye:</strong> <em>' +
            "Please. I don’t want to get into any trouble, okay? Promise me I won't! Alright.  I… I saw some men… kidnap her. But nobody believes me. They say she ran off with a boy or something but that's not true. They took her, with force, and pulled her into an armed carriage. At night, here in Whitehaven! Not very far from the Academy.  <br>" +
            '<br>' +
            " She knew someone was after her. That's why she moved to The Belows first. She stayed there for a couple of days before getting kidnapped. </em>" +
            '<br><br><strong>Michelle:</strong> <em>' +
            "Hmm… The Belows. So that's where she went. She never told me she was heading there, though. God, this is getting more and more serious.  (Whisper) What the hell happened to you, Addi?</em>" +
            ' ',
        );
      }
      text(' ');
      if (s.adpos3 === 2) {
        html(
          ' <strong>You:</strong> <em>' +
            "Hey! Speak up or I'll contact your patron and purchase you as my personal fuck-toy. You're gonna tell me what I want to know – else you'll be regretting it for the rest of your miserable life. Understood?</em>" +
            '<br><br><strong>Faye:</strong> <em>' +
            "(Sobbing) Sir… Please. Don’t… I just don’t want to get into any trouble, okay? I… I saw some men… kidnap her. Nobody believes me. They say she ran off with someone but that's not true. They took her, with force, and pulled her into an armed carriage. <br>" +
            '<br>' +
            " She knew someone was after her. That's why she moved to The Belows first. She stayed there for a couple of days before getting kidnapped. </em>" +
            ' ',
        );
        if (s.girlid === 6) {
          text(' ');
          if (s.likesadist >= 40) {
            t.res = 0;
            s.willpower -= 1;
          } else {
            t.res = 1;
            s.masterlove -= 3;
          }
          text(' ');
        }
        text(' ');
        if (s.avIn_girlid === 6) {
          text(' ');
          if (s.avIn_likesadist >= 40) {
            t.res = 0;
            s.avIn_willpower -= 1;
          } else {
            t.res = 1;
            s.avIn_masterlove -= 3;
          }
          text(' ');
        }
        text(' ');
        if (s.avAp_girlid === 6) {
          text(' ');
          if (s.avAp_likesadist >= 40) {
            t.res = 0;
            s.avAp_willpower -= 1;
          } else {
            t.res = 1;
            s.avAp_masterlove -= 3;
          }
          text(' ');
        }
        text(' ');
        if (s.avAp2_girlid === 6) {
          text(' ');
          if (s.avAp2_likesadist >= 40) {
            t.res = 0;
            s.avAp2_willpower -= 1;
          } else {
            t.res = 1;
            s.avAp2_masterlove -= 3;
          }
          text(' ');
        }
        text(' ');
        if (s.avAp3_girlid === 6) {
          text(' ');
          if (s.avAp3_likesadist >= 40) {
            t.res = 0;
            s.avAp3_willpower -= 1;
          } else {
            t.res = 1;
            s.avAp3_masterlove -= 3;
          }
          text(' ');
        }
        text(' ');
        if (s.avAp4_girlid === 6) {
          text(' ');
          if (s.avAp4_likesadist >= 40) {
            t.res = 0;
            s.avAp4_willpower -= 1;
          } else {
            t.res = 1;
            s.avAp4_masterlove -= 3;
          }
          text(' ');
        }
        text(' ');
        if (t.res === 0) {
          html(
            "<br><br>Michelle's corrupted mind is strongly affected by your dominant nature. Her <strong>" +
              'WILLPOWER (-1)</strong> has decreased!',
          );
        }
        text(' ');
        if (t.res === 1) {
          html(
            "<br><br>Michelle's reacts negatively to how you're treating her friend. The girl's <strong>" +
              'Affection (-3)</strong> toward you has decreased!',
          );
        }
        html('<br><br><strong>Michelle:</strong> ');
        el('em', {}, () => {
          text(
            "Hmm… The Belows. That's where she went? She… She never told me. God, this is… getting more and more serious. ",
          );
          if (t.res === 1) {
            text('And please forgive Mr. ');
            show(s.pcLastName, '$pcLastName');
            text('. He doesn’t know his manners (angry stare).');
          }
        });
        text(' ');
      }
      text(' ');
      if (s.adpos3 === 3) {
        html(
          ' <strong>You:</strong> <em>' +
            "Thank you, Faye. We'll get your old roommate back. I promise. Off you go!</em><br><br><strong>" +
            'Faye:</strong> <em>Okay. Good luck! Tell her I said hi if you meet her.</em><br><br><strong>' +
            'Michelle:</strong> <em>Thanks, Faye. Kisses and hugs to you!  <br><br>' +
            " Okay, Master. The Belows. That's a… secret place everyone knows about. Haha. It's mostly a place for us girls, even if boys are allowed down during parties. It's kept safe from getting closed by professors thanks to mighty female patrons who held powerful positions down there when they were younger. It's, ehm, run by this witch cult. In a good way! Nothing serious. Everyone just loves to party and having a cult makes it all feel more exclusive. And I guess the cult is what has kept it safe for all these years. <br>" +
            '<br>' +
            " There's an entrance in the old clock tower. I can show you. It's closed during school hours, though, so we can only go down there after 4 pm! </em>" +
            '<br><br><strong>Journal updated!</strong> ',
        );
        s.quest_miche = 6;
        text(' ');
      }
      text(' ');
      if (s.adpos3 === 4) {
        html(
          ' <strong>You:</strong> <em>' +
            "Now that wasn’t so hard, was it? You've been a good girl, Faye. I'll remember that. You're on my friendly list. For now. (wink)</em>" +
            '<br><br><strong>Faye:</strong> ',
        );
        el('em', {}, () => {
          text('Thank you, Mr. ');
          show(s.pcLastName, '$pcLastName');
          text('. Tell her I miss her if you find her, okay Michelle?');
        });
        html(
          '<br><br>' +
            ' Michelle nods and gives her old friend a hug before the two of you make it out into the great hall again. <br>' +
            '<br><strong>Michelle:</strong> <em>' +
            "Okay. The Belows. That's a secret place everyone knows about (smile). It's a place mostly meant for us girls, even if boys are allowed down during parties. It's kept safe from getting closed by professors thanks to a bunch of mighty female patrons who held powerful positions down there when they were younger.  <br>" +
            '<br>' +
            ' It\'s run by a, ehm, you could call it a witch cult. "A cult" in a good way. Nothing serious or dangerous. Everyone just loves to party and having a cult makes it all feel more exclusive.  <br>' +
            '<br>' +
            " There's an entrance in the old clock tower. I can show you. It's closed during school hours, though, so we can only go down there after 4 pm. </em>" +
            '<br><br><strong>Journal updated!</strong> ',
        );
        s.quest_miche = 6;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 0) {
      html(
        " You enter the Girls' dorms through a modest wooden door that reveals a hallway leading directly into a great room filled with sofas, long-tables and bookshelves.  <br>" +
          '<br>' +
          ' About a dozen girls, aged 12-18, are moving around in here, socializing, studying or playing games. The smell of incense, perfume and rosewater lies like a thick yet refreshing mist in the entire building. <br>' +
          '<br>' +
          " Most girls stop with what they're doing, looking up at the masculine trespasser who's just entered their private sphere. ",
      );
      if (s.aca_work >= 1 && s.aca_days >= 5) {
        html(
          '<br><br>' +
            ' One girl recognizes you and makes a hasty comment before scurrying into one of the sleeping chambers: <br>' +
            '<br>',
        );
        el('em', {}, () => {
          text('Profe… Professor ');
          show(s.pcLastName, '$pcLastName');
          text('. How do you do?');
        });
        text(' ');
      }
      html(
        '<br><br><strong>Michelle:</strong> <em>' +
          '(Innocent voice) Hmm…. 46. I wonder where that is. Oh, in here, through this corridor. I think I visited her a couple of times. We usually met out in the common room.</em>' +
          ' ',
      );
      s.dooropen1 = true;
      text(' ');
    }
    text(' ');
    if (s.adpos === 1) {
      text(' ');
      if (s.adpos2 === 0) {
        text(' ');
        s.pic = 48;
        text(' ');
        s.dooropen1 = true;
        html(
          ' You enter a surprisingly large chamber dominated by two over-sized queen beds. A worn double-desk stands underneath a tall window looking out toward the north. <br>' +
            '<br>' +
            ' One bed is obviously in use – stacked with at least ten expensive books, clothes strewn across the bed and a half-empty cup of water standing on the floor. The other side is considerably more meager with just a couple of folded clothes lying on the sheets and a pair of old boots standing on the floor.  <br>' +
            '<br><strong>Michelle:</strong> <em>' +
            "That's her boots over there. And that's her bed. At least I think it is.</em> ",
        );
        if (t.gengirl !== undefined && t.gengirlid !== 6) {
          html('<br><br>');
          el('strong', {}, () => {
            show(t.gengirl, '_gengirl');
            text(':');
          });
          html(
            ' <em>' +
              "Look, there's something engraved in one of the bedposts here. Very amateurish. Mic… Something.</em>" +
              '<br><br><strong>Michelle:</strong> <em>' +
              "Yeah, that's Michael, her ex-boyfriend. He lives in Lake City now. Far away from here. Good for Addi. He has nothing to do with this, however. Nicest boy around. Young. Peaceful. Nothing worth checking out.</em>" +
              ' ',
          );
        }
        text(' ');
      }
      text(' ');
      if (s.adpos2 === 1) {
        text(' ');
        if (s.action1 === true && s.action1b !== true) {
          html(
            ' <strong> 1 String bikini added to Inventory.<br> 1 Loin dress added to Inventory.<br> </strong><br>' +
              '<strong>Michelle:</strong> <em>' +
              "I really hope you'll not be selling those, Sir. Not that I care. Just feels wrong selling someone's clothes (awkward silence).</em>" +
              ' ',
          );
          s.ownlace += 1;
          text(' ');
          s.owngown2 += 1;
          text(' ');
          t.not = true;
          text(' ');
          s.take = 1;
          text(' ');
          s.action1b = true;
          text(' ');
        }
        text(' ');
        if (s.quest_miche === 3 && t.not !== true) {
          html(
            ' You give the room a thorough search – underneath the bed, in the desk drawers and in a small cupboard used for storing study materials and a few additional items of attire.  <br>' +
              '<br>' +
              ' The room is very austere, except the clothes on the bed, and a wastebin with a couple of crumbled notes in it at the foot end of the bed.   <br>' +
              '<br>',
          );
          addmins(18);
          text(' ');
          s.daycount += 3;
          text(' ');
        }
        text(' ');
        if (s.quest_miche === 4 && t.not !== true) {
          html(
            ' You search through the wastebin and fine one note in particular that catches your interest. <br>' +
              '<br><strong>"Note" added to Clues!</strong> ',
          );
          s.take = 1;
          text(' ');
          s.michtalk = 1;
          text(' ');
          s.michtalk2 = 1;
          text(' ');
          s.michtalk3 = 1;
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.scaving === 45) {
    text(' ');
    s.pic = 50;
    text(' ');
    if (s.adpos === 0) {
      text(' ');
      if (s.action === 0) {
        text(' ');
        s.dooropen2 = true;
        html(
          ' After removing a fake padlock, you enter the old clocktower of Whitehaven Academy. The tower, once responsible for waking up students in the morning, hasn’t been used for almost half a century. Its sole purpose today is safeguarding the entrance to The Belows, a section of The Great Sewer Catacombs, built by stonemasons a couple of years after The Severance in response to the increased flooding caused by The Red River. <br>' +
            '<br>' +
            " Having descended a huge set of stairs that look like something found in cathedrals, you're now standing in a water-infested alleyway that splits into two tunnels. ",
        );
        s.action = 1;
        text(' ');
      } else {
        text(" You're standing in the water-infested hallway of The Belows. ");
        if (s.michtalk3 === 1) {
          html(
            '<br><br><strong>Michelle:</strong> <em>' +
              "This place brings back so many memories. And it's sooo huge! A friend of mine, Disa, went missing down here once. When she was 13 or 14. She found herself back after a day or two but probably walked miles through abandoned tunnels that hadn’t seen a human for centuries.</em>" +
              ' ',
          );
          delete s.michtalk3;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.michtalk === 1) {
        html(
          '<br><br><strong>Michelle:</strong> <em>' +
            "That way leads down to the quarters, where students can rest and study. Or… Do mushroom trips without getting disturbed by adults. The other way, through those bars, leads to the great hall. That's where all the parties are held! And where people hang out. Unless they're taking mushrooms.<br>" +
            '<br>Those mushrooms actually grow down here! <br><br>' +
            " Oh, and mind your step. It rained just a couple of days ago. It's wet down here. But it's dryer further inside. </em>" +
            ' ',
        );
        delete s.michtalk;
        text(' ');
      }
      text(' ');
      s.adpos2 = 0;
      text(' ');
      s.adpos3 = 0;
      text(' ');
    }
    text(' ');
    if (s.adpos === 1) {
      text(' ');
      s.pic = 51;
      text(' ');
      if (s.adpos2 === 0) {
        text(
          " You're standing in the great hall of The Belows. You spot at least ten teenagers down here, most of them young girls, occupied with smoking, drinking, talking and doing other stuff that the professors above would deem highly inappropriate even in the dark catacombs of Ikaanos.  ",
        );
        if (s.quest_miche === 6) {
          html(
            '<br><br>' +
              ' A woman in her early 20s approaches you with a defying stare – looking almost like a guard dog who wants to run you off the grounds. <br>' +
              '<br><strong>Girl:</strong>',
          );
          el('em', {}, () => {
            text(' ');
            if (s.aca_work >= 1 && s.credit >= 1000) {
              text('Wh… Professor ');
              show(s.pcLastName, '$pcLastName');
              text(
                '? What are you doing down here? Can I help you? This is not part of The Academy. I advise you to leave right away.',
              );
            } else {
              text('Who the hell are you? Get off. This place is not open to the public.');
            }
            text(' ');
          });
          html(
            '<br><br><strong>Michelle:</strong> <em>' +
              "Ehm. Hello? I'm a former student here. Name's Michelle. We're looking for so…</em><br><br><strong>" +
              "Girl:</strong> <em>Sorry. Can't help you. Leave. Please.</em> ",
          );
        }
        text(' ');
      }
      text(' ');
      if (s.adpos2 === 1) {
        text(' ');
        t.mani = true;
        text(' ');
        include('DiceRolls');
        text(' ');
        s.chance = s.manipulate;
        text(' ');
        s.chance -= s.skillroll;
        text(' ');
        if (s.credit >= 1000) {
          s.chance += 15;
        }
        text(' ');
        if (s.aca_work >= 1) {
          s.chance += 15;
        }
        html(
          ' <strong>You:</strong> <em>' +
            "Take it easy. Okay? We're just looking for a missing girl. I heard she spent her last days down here before she disappeared. Must've been several months ago. Her name's Adrienne. You know her? We need to check her bedroom, if she had one down here.</em>" +
            '<br><br>',
        );
        if (s.chance >= 1) {
          text(' ');
          include('Success');
          html(
            "<br><br><strong>Girl:</strong> <em>Michelle? That's really you? Damn, girl. You've grown.</em><br>" +
              '<br><strong>Michelle:</strong> <em>' +
              'Yeah. I kinda remember you too. You were there at my initiation a few years ago.</em><br><br>' +
              '<strong>Girl:</strong> <em>' +
              "Ah. Probably. Haha. I'm almost always drunk down here. Anyway. Adrienne? Yeah? What happened to her? She just… vanished. Rumors say that some men abducted her. Don’t wanna think what they did to that poor girl. I guess there are Spheremasters up there who pay good money to enslave and fuck free women. Maybe they taste different, I don’t know. <br>" +
              '<br>' +
              " Alright. She had a bed here for a couple of days. In one of the old service chambers. But we've not held that bunk for her. You gotta understand that. Her stuff's not there. We stowed it away in one of the storage rooms. You could go check if you wanna. I don’t remember but there were some books and clothes at her bedside. Ay, well… good luck finding her!  </em>" +
              '<br><br><strong>Journal updated!</strong> ',
          );
          s.quest_miche = 7;
          text(' ');
        }
        text(' ');
        if (s.chance <= 0) {
          text(' ');
          include('Fail');
          html(
            '<br><br><strong>Girl:</strong> <em>' +
              "Sorry. Don’t remember that name. I'm usually drunk when I'm down here so my memory's a bit foggy. Also, we don’t keep tabs on girls who come and go – that'd go against our holy codes.</em>" +
              ' ',
          );
          t.bribe = true;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.adpos2 === 2) {
        html(
          ' <strong>You:</strong> <em>' +
            "What if I'd add some… gold to your coffers down here? Enough to throw you a big party with booze and stimulants? I give some, you give some.</em>" +
            '<br><br><strong>Girl:</strong> <em>' +
            'Hahah… Oh. Adrienne you say? I thought you meant Adrian. Yeah… Adrienne. What happened to her? She just… vanished. Rumors say that some men abducted her. I don’t wanna think what they did to that poor girl. I guess there are Spheremasters up there who pay good money to enslave and fuck free women. Maybe they taste different, I don’t know. <br>' +
            '<br>' +
            " Alright. She had a bed here for a couple of days. In one of the old service chambers. But we've not held that bunk for her. You gotta understand that. Her stuff's not there. We stowed it away in one of the storage rooms. You could go check there. I don’t remember but there were some books and clothes at her bedside.  <br>" +
            '<br>' +
            " So, you have my blessing to roam The Belows. Guards won't disturb you. I promise. They're currently busy in the bed here behind me. Haha! </em>" +
            '<br><br><strong>Journal updated!</strong> ',
        );
        s.quest_miche = 7;
        text(' ');
      }
      text('  ');
    }
    text(' ');
    if (s.adpos === 2) {
      text(' ');
      if (s.quest_miche === 7) {
        text(' ');
        s.michloot = 1;
        text(' ');
        s.pic = 50;
        html(
          " You're standing in a damp stone corridor with at least twenty metal doors running along its sides. Michelle points to one of them. <br>" +
            '<br><strong>Michelle:</strong> <em>' +
            "That's the storage room. I made out… I mean, I think I've been there before.</em> ",
        );
        t.doorok = true;
      } else {
        html(
          ' You walk down a damp stone corridor with at least twenty metal doors running along its sides. Some are locked, others are open, revealing either a complete emptiness or a pair of rusty bunkbeds.<br>' +
            '<br>' +
            "Searching this area for Adrienne's belongings without knowing where to look is almost impossible. <br>" +
            '<br><strong>Michelle:</strong> <em>I have no idea where she lived. Maybe we could ask someone.</em> ',
        );
      }
      text('  ');
    }
    text(' ');
    if (s.adpos === 3) {
      text(' ');
      if (s.quest_miche === 7) {
        text(' ');
        s.pic = 52;
        html(
          ' You enter one of the many storage rooms connected to the sewer system – still lit by ever-glowing nanite lamps.  <br>' +
            '<br>' +
            ' Rumors say that the Great Ikaanians, those who ruled here before The Severance, were about to construct a large underground transportation system between Ikaanos and Lake City. These rooms are probably part of that abandoned project.   <br>' +
            '<br>',
        );
        addmins(30);
        text(' ');
        s.daycount += 5;
        html(
          ' <strong>Michelle:</strong> <em>' +
            "Oh, look. There's Adrienne's backpack! And old clothes. I'm gonna keep this scarf.</em><br><br>" +
            ' Aside from clothes and useless personal memorabilia, you also spot a pouch filled with pencils and three worn books. Two of them, "The Truth behind The Royal Hellhunters", and "Midnight in Ikaanos", are worthless paperbacks; the other, however, seems to be Adrienne Keller\'s personal diary.  ',
        );
      } else {
        s.pic = 52;
        if (s.michloot === 1) {
          html("<strong>Adrienne Keller's diary added to Clues!</strong>");
          s.take = 1;
          html('<br><br><strong>Journal updated!</strong> ');
          delete s.michloot;
        }
      }
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.scaving === 46) {
    text(' ');
    s.pic = 53;
    text(' ');
    if (s.adpos === 0) {
      text(' ');
      addmins(18);
      text(' ');
      s.daycount += 3;
      text(' ');
      s.knock = true;
      html(
        " After knocking on the entrance to one of Crystal Heights' fashionable town houses, a tall man in his 60s opens the door, dressed in a butler's uniform.  <br>" +
          '<br>' +
          " As you're a relatively well-known figure in Ikaanos, it only takes a couple of minutes before you're granted an audience with the master of the household, the esteemed businessman Patrick Keller. <br>" +
          '<br>' +
          " You're also able to spot a younger man in the background, probably Mr. Keller's son, dressed in typical ",
      );
      action('emkid', () => {
        s.history = 33;
        popup('History');
      });
      html(
        " fashion. <br><br><strong>Patrick:</strong> <em>Thank you Douglas. I'll take it from here. <br><br>" +
          " Yes? I'm a bit busy. You wanted to speak with me? Is this about the New Tokyo shipment? I've sold all the assets. Do I have to keep informing you guys about that?</em>" +
          ' ',
      );
      if (s.crew >= 3) {
        html('<br><br><strong>Boy:</strong> ');
        el('em', {}, () => {
          text("(Whisper) Dad, there's an armed party outside our house? What… are they doing here? ");
          if (t.aydenhere === true) {
            text('One of them is that soldier from Virax Springs.');
          }
        });
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 1) {
      text(' ');
      include('DiceRolls');
      text(' ');
      s.chance = s.manipulate;
      text(' ');
      s.chance -= s.skillroll;
      text(' ');
      if (s.crew >= 3) {
        s.chance += 20;
      }
      text(' ');
      t.mani = true;
      text(' ');
      if (s.action1 !== true && s.action2 !== true) {
        html(
          ' <strong>You:</strong> <em>' +
            "We're here about something completely unrelated to that, Mr. Keller. At least I think so. I'm doing a favor for someone and need to know the whereabouts of your niece, Adrienne Keller. Do you have any information about what happened to her?</em>" +
            '<br><br><strong>Patrick:</strong> <em>' +
            'W… What? Why do want to dig into that old case? Well. No. I don’t know anything. She wasn’t really happy with her "situation". Rumors say she ran off with a guy. Or killed herself. <br>' +
            '<br>' +
            "Her parents were… imprisoned. That probably destroyed her emotionally. Poor girl. Didn’t know her very well, I'm afraid. Was that all?</em>" +
            ' ',
        );
      }
      text(' ');
      if (s.action1 === true && s.action1b !== true) {
        html(' <strong>You:</strong> ');
        el('em', {}, () => {
          if (s.threatfirst === true) {
            text(
              "Sorry. I get distressed sometimes when dealing with matters that are… serious. Let's solve this as gentlemen, okay? Give me his name and I'll never bother you again. We'll forget all about this. That's a good deal for you. Considering the obvious crime committed here. Just a name. Please.",
            );
          } else {
            text(
              "Actually… I have her diary right here and it tells a completely different story. It's actually a rather troublesome read. Implying you've sold off a freeborn girl, of noble status even, to a timberlord somewhere. Now that's a very, very serious crime. I'm willing to forget everything about it, however, if you just give me the timberlord's name.",
            );
          }
        });
        html('<br><br>');
        s.perfirst = true;
        s.chance -= 50;
        if (s.chance >= 1) {
          text(' ');
          include('Success');
          html(
            '<br><br> Patrick sighs and looks at his son before responding: <br><br><em>' +
              "I… I ensure you… I have done nothing wrong. (nervous gulp) However. I guess this is your lucky day. Indeed! It happens… A… A little bird recently told me that she's currently working in James Fornica's harem. The preacher out west? Not far from Darkmere. But that's all I know, okay?</em>" +
              '<br><br><strong>Michelle:</strong> <em>You bastard! You sold her as a slave!</em><br><br><strong>' +
              'You:</strong> <em>' +
              "Thank you, Sir. Michelle. Come. There's not much more we can do here. We need to move fast.</em>",
          );
          delete s.threatfirst;
          delete s.perfirst;
          html('<br><br><strong>Journal updated!</strong> ');
          s.adpos = 2;
          text(' ');
          s.quest_miche = 12;
          text(' ');
        }
        text(' ');
        if (s.chance <= 0) {
          text(' ');
          include('Fail');
          html(
            '<br><br><strong>Patrick:</strong> <em>' +
              "What's this? Preposterous accusations. I have no control over that little bitch. Get out of my house or I'll call on the police!</em>" +
              ' ',
          );
        }
        text(' ');
        s.action1b = true;
        text(' ');
      }
      text(' ');
      if (s.action2 === true && s.action2b !== true) {
        html(' <strong>You:</strong> ');
        el('em', {}, () => {
          if (s.perfirst === true) {
            text(
              "Alright. You're a tough nut to crack. I know I'll end up dead if I did something violent here today, being just 200 yards away from the palace and all, but if you don’t give me his name, I promise you, asshole, that you'll never feel safe when setting your first foot outside Emerald Island. Understood? Tell me his fucking name!",
            );
          } else {
            text(
              "Actually, I do believe you know her. Well enough to sell her off to a timberlord somewhere outside Ikaanos. I want his name, or you'll be really fucking sorry. You obviously don’t know who you're messing with, asshole.",
            );
          }
        });
        html('<br><br>');
        s.threatfirst = true;
        if (s.chance >= 1) {
          text(' ');
          include('Success');
          html(
            '<br><br><strong>Patrick:</strong> <em>' +
              "Alright, alright. Take it easy! She… She's currently out at Preacher's Pond. Over at James Fornica's mansion. You know, the Mad Preacher? That's all I know, okay? She works at his harem. I have no more details. Please, it's the truth!</em>" +
              '<br><br><strong>Michelle:</strong> <em>Fucking asshole! What did she ever do to you?</em><br><br>' +
              '<strong>You:</strong> <em>' +
              'Michelle. We need to move fast. Thank you, Mr. Keller (fake smile). We got what we need. For now.</em>' +
              '<br><br><strong>Journal updated!</strong> ',
          );
          delete s.threatfirst;
          text(' ');
          delete s.perfirst;
          text(' ');
          s.adpos = 2;
          text(' ');
          s.quest_miche = 12;
          text(' ');
        }
        text(' ');
        if (s.chance <= 0) {
          text(' ');
          include('Fail');
          html(
            '<br><br><strong>Patrick:</strong> <em>' +
              "You're insane! Don’t you know who I am? I could have the forces of both Ikaanos and Lake City rain down upon you and your household. GET OUT!</em>" +
              ' ',
          );
        }
        html('<br><br> Your <strong>Influence (-100)</strong> has decreased! ');
        s.credit -= 100;
        text(' ');
        s.action2b = true;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 3) {
      html(
        ' <strong>You:</strong> <em>' +
          "Hey! No hard feelings, okay? I respect you, Mr. Keller. You're a distinguished businessman who should be recognized. Anyway, good day, Sir! </em>" +
          "<br><br> Your <strong>Influence (+75)</strong> has increased! <br><br> Michelle's <strong>" +
          'Affection (-1)</strong> toward you has decreased! ',
      );
      s.credit += 75;
      text(' ');
      delete s.threatfirst;
      text(' ');
      delete s.perfirst;
      text(' ');
      t.okgo46 = true;
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.scaving === 47) {
    text(' ');
    s.pic = 54;
    text(' ');
    if (s.adpos === 0) {
      text(' ');
      addmins(12);
      text(' ');
      s.daycount += 2;
      html(
        " Furious about your inability to get the man talking, you storm out of the main room and into the hallway. Just when you're about to leave, the younger man who you noticed earlier emerges from a side entrance and speaks out in a low voice: <br>" +
          '<br><em>' +
          "Hey! I know where she is. That old fart will never tell you no matter how much you throw at him. Bastard. Adrienne's my cousin. I kinda had a crush on her. … Don’t look at me like that. We're not technically related. Haha. We're not even the same race! <br>" +
          '<br>' +
          " Anyway, you'll find her at the house of the Mad Preacher. In Preacher's Pond. Now, go. This convo never happened! </em>" +
          '<br><br><strong>Journal updated!</strong> ',
      );
      s.quest_miche = 12;
      text(' ');
    }
    text(' ');
    if (s.adpos === 1) {
      html(
        " <strong>You:</strong> <em>Hey, thanks! I'll remember this.</em><br><br><strong>Son:</strong> <em>" +
          "Yeah. No worries. Hey, you must be Michelle, right? Her friend? I remember you. Good luck findin' her!</em>" +
          ' ',
      );
    }
    text(' ');
  }
  text(' ');
  if (s.scaving === 48) {
    text(' ');
    if (s.stopvir !== true) {
      text(' ');
      if (s.quest_miche === 14 || s.quest_miche === undefined || s.quest_miche <= 11 || s.quest_miche >= 15) {
        text(' ');
        s.pic = 55;
        html(
          ' <strong>Door virgin:</strong> <em>' +
            'Our master is unfortunately unavailable right now. Please return another day.</em> ',
        );
        t.again = true;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    delete s.stopvir;
    text(' ');
    if (s.quest_miche === 12) {
      text(' ');
      if (s.adpos === 0 && s.action3 !== true) {
        text(' ');
        s.pic = 55;
        html(
          ' The hall of The Mad Preacher is actually an old Moontemple, built a century ago during the golden dawn of The Church of The Two Moons. <br>' +
            '<br>' +
            " After knocking on the reinforced durasteel door, it takes less than 30 seconds before a single teenage girl opens it, smiling suggestively at you. She's almost completely naked and there are no other guards present. The entire scene takes you by surprise and you need a few extra seconds to gather yourself before responding. <br>" +
            '<br><strong>Door virgin:</strong> ',
        );
        el('em', {}, () => {
          text('Good ');
          if (s.daycount >= 190) {
            text('evening');
          } else {
            text('day');
          }
          text(' to you, Sir. How can I assist you? ');
        });
        text(' ');
      }
      text(' ');
      if (s.action3 === true && s.action3b !== true) {
        text(' ');
        s.pic = 56;
        html(
          ' <strong>You:</strong> <em>' +
            ' I… I ehm, would like to request an audience with James Fornica. Is he in?</em><br><br>',
        );
        s.music = 14;
        s.break = true;
        html(
          '<strong>Door virgin:</strong> <em>' +
            "Ah. I see. … Our great Master lives in perfect equilibrium, he seldom has a reason to leave his domains. He's in. Follow me. </em>" +
            '<br><br>' +
            " You're taken into a large hall – probably the old temple's main sanctuary. Here, amidst several sets of comfortable armchairs and divans, the girl asks you to sit down.  <br>" +
            '<br><strong>Door virgin:</strong> <em>' +
            "Wait here for a short moment and I'll alert him of your presence.</em><br><br><strong>" +
            'Michelle:</strong> <em>(Whisper) What is this place? It doesn’t feel real. Almost like a dream.</em>' +
            ' ',
        );
        if (t.aydenhere === true) {
          html(
            "<br><br><strong>'Ayden:</strong> <em>" +
              'They have guards, however. Two females. Dressed in light armor. Over there in the alcove. Barely visible. </em>' +
              ' ',
          );
        }
        text(' ');
        s.action3b = true;
        text(' ');
      }
      text(' ');
      if (s.adpos === 1) {
        text(' ');
        s.pic = 57;
        text(' ');
        addmins(30);
        text(' ');
        s.daycount += 5;
        html(
          " It takes over 30 minutes before a well-built, and well-hung, man, standing at least 6'8\" tall, enters the great hall from a side passage. There's no doubt this man is the renowned warlord known as The Mad Preacher.  <br>" +
            '<br>' +
            " He heads over to the main wall - where the holy moonstone once stood – and places himself on a wooden chair, where he's quickly serviced by a group of women who emerge from the shadows like rats.  <br>" +
            '<br> The Preacher doesn’t land his eyes on you, however, instead focusing on your company. <br><br>' +
            '<strong>Preacher:</strong> ',
        );
        el('em', {}, () => {
          text('What have we here? Lovely. A girl and her Master. ');
          if (t.gengirlid !== 6 && t.gengirlid >= 1) {
            text(
              'Oh, girls. Sorry. I didn’t see the other angels because this angel here shines a little extra bright (gestures toward Michelle).',
            );
          }
          text(' ');
        });
        html(
          '<br><br>' +
            " The preacher reaches for Michelle's hand and gives it a prolonged kiss before looking up at you. <br>" +
            '<br><strong>Preacher:</strong> <em>' +
            "But I guess it's your Master, girl, who wants a word with me?</em> ",
        );
      }
      text(' ');
      if (s.adpos === 2 && s.action1 !== true) {
        text(' ');
        s.pic = 58;
        html(
          ' <strong>You:</strong> <em>' +
            "That's right, Mr…. Fornica? Odd. Was that really your father's name or is it something you've taken to enhance this… fairytale you're trying to create here?</em>" +
            '<br><br><strong>Preacher:</strong> <em>' +
            "Indeed. It was in fact my father's name. (smile) I'd love to talk a long bit about all that, and my fairytale, but I'm currently occupied with tutoring a pair of newly arrived girls, twins in fact, ehm… Sorry if I have to stress you but please, indulge me. What's your business here?</em>" +
            '<br><br><strong>You:</strong> <em>' +
            "I'm here for Adrienne Keller. A girl aged 17 or 18. She would've joined your harem a few months ago if I'm correct. I mean to buy her back. She's coming with me in either way.</em>" +
            '<br><br><strong>Preacher:</strong> <em>' +
            "Oh, sweet Addie. Yeah. I've been saving her for something special. I like cute, Asian girls. They have a different flavor. Especially the young ones.  You want her? Why? What does she mean to you? </em>" +
            '<br><br><strong>You:</strong> <em>' +
            "She's a friend of Michelle here, my… company. And we're both desperate to get her back.</em><br><br>" +
            ' The preacher looks at Michelle with a heartwarming gaze and says: "<em>' +
            'Oh, my dear angel. Is she your friend? I would never dream of destroying the friendship between two young, curious girls. No way!</em>' +
            '" <br><br> He then turns his eyes toward you, exclaiming in a much harsher tone: "<em>' +
            "However, I'm still a businessman. One has to be, in a world like this. But I'm always open for negotiations. This case cannot be solved with money, however, as I've already got enough of that. I have some suggestions. You might not like them. But you have to accept at least one route if you want to get your hands on that adorable teenager.</em>" +
            '" ',
        );
      }
      text(' ');
      if (s.action1 === true && s.action1b !== true) {
        text(' ');
        s.pic = 58;
        html(
          ' <strong>You:</strong> <em>' +
            'What stops me from taking the girl back, using force? Force that would end with you getting killed.</em>' +
            ' ',
        );
        if (s.mcpower >= 25) {
          html('<br><br>');
          el('center', {}, () => {
            el('div', { class: 'green tex18px' }, () => {
              text('Sufficient Power Value (');
              show(s.mcpower, '$mcpower');
              text(')!');
            });
          });
          html(
            '<br><strong>The Preacher:</strong> <em>' +
              'Mmmh… Take women by force. I like that. And I like power! You are obviously one soaking in just that. Alright, from one warlord to another, take her. As a gift. As a symbol of us two understanding each other. </em>',
          );
          s.quest_miche = 14;
          s.adpos = 0;
          html('<br><br>');
          include('MissionComp');
          html("<center> <strong>New NPC icon added (Preacher's Pond)!</strong> </center>");
        }
        text(' ');
        if (s.mcpower <= 24 || s.mcpower === undefined) {
          html('<br><br>');
          el('center', {}, () => {
            el('div', { class: 'red tex18px' }, () => {
              if (s.mcpower === undefined) {
                text('Tier2+ Great House parameters are currently UNDEFINED!');
              } else {
                text('Insufficient Power Value (');
                show(s.mcpower, '$mcpower');
                text('/25)!');
              }
            });
          });
          html(
            '<br><strong>The Preacher:</strong> <em>' +
              'Yes! I love it when a man uses "force" and "girl" in the same sentence. (warm laughter) However, my squadron of female gladiatrixes here are quite forceful, and such an act <strong>' +
              'would</strong>' +
              ' probably end with me getting killed, I acknowledge that, but also the demise of the lovely, petite and very cute Miss Adrienne Keller. Now, we wouldn’t want that, would we?</em>' +
              '<br><br><strong>You:</strong> <em>' +
              "Ehm… I guess you're right. Maybe there are other ways we could solve this.</em> ",
          );
        }
        text(' ');
        s.action1b = true;
        text(' ');
      }
      text('  ');
    }
    text(' ');
    if (s.quest_miche >= 13) {
      text(' ');
      if (t.again !== true) {
        s.pic = 58;
      }
      text(' ');
      if (s.premusic === true) {
        s.music = 14;
        text(' ');
        s.break = true;
        delete s.premusic;
      }
      text(' ');
      if (s.adpos === 0 && s.quest_miche <= 13) {
        html(
          ' <strong>The preacher:</strong> <em>' +
            'Alright, here are your alternatives to procure young Miss Keller. <br><br>' +
            " Alternative number one – give me one hour together with this sweet angel (points toward Michelle). I'll show her what true pleasure is – but also how to properly service a man. She'll not be hurt, although probably heavily fatigued and sore. Let her body openings heal for a couple of days at least. She's perfect. I love her already. Cutest girl I've seen in years. <br>" +
            '<br>' +
            " Alternative number two – I'm a Master gambler. Defeat me in cards, and she's yours. Best out of three. If you lose, return another day and play against me again. I'm so skilled in the art of cards that no woman has ever defeated me. I seldom meet men, so I'd love the opportunity to face off against one if playing for something valuable.  </em>" +
            ' ',
        );
      }
      text(' ');
      if (s.adpos === 1) {
        text(' ');
        s.pic = 59;
        html(
          ' <strong>You;</strong> <em>' +
            "Michelle. Make yourself ready. I've done everything in my power to save your friend, now it's up to you.</em>" +
            '<br><br><strong>Michelle:</strong>',
        );
        el('em', {}, () => {
          text(' ');
          if (s.npc.av6.likesadist <= 14) {
            text(
              "You can't be serious? Look at that guy. He'll destroy me! … Well… Okay. It's for Adrienne. I'll… I'll do it.",
            );
          }
          text(' ');
          if (s.npc.av6.likesadist >= 15 && s.npc.av6.likesadist <= 39) {
            text(
              "(sigh) Well… Okay. It's for Adrienne. I'll do it. Even if it'll feel like I've been run over by a carriage after he's done with me.",
            );
          }
          text(' ');
          if (s.npc.av6.likesadist >= 40 && s.npc.av6.likesadist <= 59) {
            text(
              "Of course, Master. I'd love to tas… I love to service you in all ways. I'll let him ravage me. For our household's sake. And Adrienne's.",
            );
          }
          text('  ');
          if (s.npc.av6.likesadist >= 60) {
            text(
              "(Smile) I thought you'd never ask. I'll let him have his way with me. Please, Master, promise you'll watch.",
            );
          }
          text(' ');
        });
        html(
          '<br><br>' +
            " It takes some time for your girl to get ready – putting all her clothes on a nearby table and lubricating her pussy with a special \"ointment\" provided by the door virgin. The Preacher then grabs Michelle the moment she starts walking toward him, using a gentleness that's also dominant and firm, letting her know there's no way out of his grasp once you've accepted the man's invitation. And he takes her right there, without moving into another chamber, just as if he's tasting a new whiskey brought to him by a neighbor. <br>" +
            '<br>' +
            " The following thirty minutes opens up new avenues in Michelle, after The Preacher's massive cock slides into her pussy, causing her to utter a painfully loud shriek of surprise. Being almost three inches wide, the thing looks like the root of sprawling apple tree searching its way into the shivering teenager. <br>" +
            '<br>' +
            " Fortunately, for Michelle, The Preacher stops at vaginal intercourse; putting that huge thing in her anus would most certainly kill or severely injure the poor girl, whose pussy is already stretched to its breaking point. In fact, her entire body gets to experience a new limit – Michelle looks like a small girl riding a horse for the first time as she tries to thrust her hips over The Preacher's hardon in a satisfying way that'll both arouse him and not cause her any more pain than necessary. <br>" +
            '<br>' +
            " After what feels like an eternity, the Mad Preacher begins to moan like a bull, signaling that it's time to finish! <br>" +
            '<br><strong>Michelle:</strong> ',
        );
        el('em', {}, () => {
          text(' ');
          if (s.npc.av6.likesadist <= 14) {
            text("Oh, God, thank you! (Sobbing) I can't take this anymore!");
          }
          text(' ');
          if (s.npc.av6.likesadist >= 15 && s.npc.av6.likesadist <= 39) {
            text("Oh… Yes… Please, cum inside me. I'm done!");
          }
          text(' ');
          if (s.npc.av6.likesadist >= 40 && s.npc.av6.likesadist <= 59) {
            text("Oh, yes! Please, Sir, fill me up good! I'm so ready for your cum!");
          }
          text(' ');
          if (s.npc.av6.likesadist >= 60) {
            text('Oh, yes! OH YES! Cum inside me! Fill me up, PLEASE!');
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (s.adpos === 2) {
        text(' ');
        s.pic = 60;
        html(
          "  But The Preacher's animalistic outburst doesn’t mean it's over – far from it. Instead of filling her womb with spunk, the grim-looking warlord lifts Michelle up like she's a kitten, pulls his dripping manhood out from her pussy and flips her over. While the girl's flailing her legs around his shoulders, the preacher buries his face between her wet pussy lips while searching her mouth with his cockhead, which he eventually pushes past her lips until the shaft's physical proportions stops if from going further inside. <br>" +
            '<br>' +
            " Michelle's forced to endure this new position for an additional ten, agonizing minutes that fill the great hall with a cacophony of The Preacher's hungry lips and her gagging moans.   <br>" +
            '<br>' +
            ' Then, suddenly and unexpectedly, he starts shooting her mouth full of cum, but not until making Michelle orgasm at least three times – thanks to his almost magically skilled tongue. <br>' +
            '<br>' +
            ' The duo finally falls to the floor in a heap of sweat-covered flesh – The Preacher, muscular and hairy; Michelle, petite and virgin-like. <br>' +
            '<br><strong>Michelle:</strong> ',
        );
        el('em', {}, () => {
          text(' ');
          if (s.npc.av6.likesadist <= 14) {
            text('(Sobbing) I… I feel so strange… I feel so corrupted…');
          }
          text(' ');
          if (s.npc.av6.likesadist >= 15 && s.npc.av6.likesadist <= 39) {
            text("Oh… God… Jesus… That was… Wow… Please… I'm hurting so bad right now…");
          }
          text(' ');
          if (s.npc.av6.likesadist >= 40 && s.npc.av6.likesadist <= 59) {
            text('Oh. GOD… Please… I want… More…');
          }
          text(' ');
          if (s.npc.av6.likesadist >= 60) {
            text('Please… Don’t stop. Please, fuck me for an eternity… I beg you…');
          }
          text(' ');
        });
        text(' ');
        if (s.npc.av6.likesadist >= 40) {
          html(
            '<br><br><strong>Preacher:</strong> <em>' +
              'Haha… Oh, sweet, little Michelle. Unfortunately, the Moons have only gifted me with a limited time here on Raana. I have so many girls that stand in line, girls that also want my blessing.</em>' +
              ' ',
          );
        }
        html(
          "<br><br> Michelle's <strong>Corruption (+5)</strong> has increased!<br> Michelle's <strong>" +
            'Pussy wear (+35)</strong> and <strong>Oral wear (+15)</strong> have increased!<br>' +
            " Michelle's <strong>Vaginal skill (+2)</strong> has increased! ",
        );
        s.npc.av6.likesadist += 5;
        s.npc.av6.pussywear += 35;
        s.npc.av6.oralwear += 15;
        s.npc.av6.pussyxp += 2;
        s.prefuck = 10;
        s.adpos = 0;
        html(
          '<br><br><strong>Preacher:</strong> <em>' +
            "Mmmh… That was like a very, very fine bottle of wine. Haha. Thank you both for the experience. Miss Keller's yours. Head over to the barracks. You'll find her there. Now, I have a duo of twins that needs some stretching.</em>" +
            '<br><br>',
        );
        include('MissionComp');
        html("<center> <strong>New NPC icon added (Preacher's Pond)!</strong> </center><br>");
      }
      text(' ');
      if (s.adpos === 99) {
        text(' ');
        s.pic = 58;
        text(' ');
        include('DiceRolls');
        text(' ');
        s.chance = s.gambling;
        text(' ');
        s.chance -= s.skillroll;
        text(' ');
        s.chance -= 20;
        text(' ');
        if (s.skillroll === 1) {
          s.chance += 50;
        }
        text(' ');
        t.gambling = true;
        text(' ');
        if (s.adpos2 === 0) {
          html('<strong>You:</strong> ');
          el('em', {}, () => {
            text("Get your cards out. I'm gonna defeat you. ");
            if (s.gambling >= 40) {
              text("I'll show you how we guys from Furrys play poker.");
              t.fur = true;
            }
          });
          if (t.fur === true) {
            html(
              '<br><br><strong>Preacher:</strong> <em>' +
                'Furrys? Never heard of it. Sounds… like a special place. Haha!</em>',
            );
          }
          s.wins = 0;
        }
        text(' ');
        if (s.adpos2 === 1) {
          text(' ');
          addmins(18);
          text(' ');
          s.daycount += 3;
          html(' You prepare yourself for the first round of cards against The Mad Preacher. <br><br>');
          if (s.chance >= 1) {
            text(' ');
            include('Success');
            html('<br><br> Hurray! You win this round! ');
            s.wins += 1;
            text(' ');
          } else {
            text(' ');
            include('Fail');
            html(
              '<br><br>' +
                ' Your opponent is unfortunately superior this round – even if his cards do seem a bit too good to be true. ',
            );
          }
          text(' ');
        }
        text(' ');
        if (s.adpos2 === 2) {
          text('You move on for another round against your opponent. ');
          addmins(18);
          s.daycount += 3;
          html('<br><br>');
          if (s.chance >= 1) {
            text(' ');
            include('Success');
            html(
              '<br><br>' +
                " You're dealt a hand of cards that you know will win, and try not to smile while watching the preacher's desperate sighs as he's beaten. ",
            );
            s.wins += 1;
            text(' ');
          } else {
            text(' ');
            include('Fail');
            html(
              '<br><br> Your opponent is a tough asshole. <br><br><strong>Mad Preacher:</strong> <em>' +
                'That was luck. I have to acknowledge that. But luck is almost as exhilarating as oral sex, don’t you think?</em>' +
                ' ',
            );
          }
          text(' ');
        }
        text(' ');
        if (s.adpos2 === 3) {
          text('You prepare for the final round of cards against The Mad Preacher. ');
          addmins(18);
          s.daycount += 3;
          html('<br><br>');
          if (s.chance >= 1) {
            text(' ');
            include('Success');
            html('<br><br> This game was yours already from the start. ');
            s.wins += 1;
            text(' ');
          } else {
            text(' ');
            include('Fail');
            html('<br><br> Fuck! Your opponent is way better than you this time around. ');
            if (s.wins >= 2) {
              html(
                'It doesn’t matter, however, as you\'ve scored enough to win the bout against The Mad Preacher! <div class="green">' +
                  'Congratulations!</div>',
              );
            }
            text(' ');
          }
          text(' ');
          if (s.wins <= 1) {
            text(' ');
            t.mich_go = true;
            text(' ');
            s.adpos = 0;
            text(' ');
          }
          text(' ');
          if (s.wins <= 1) {
            html("<br><br> Unfortunately, it's your only win, which is not enough to give you Adrienne this time. ");
            s.nogamble = true;
            text(' ');
          }
          text(' ');
          if (s.wins >= 2) {
            s.adpos = 0;
            html(
              '<br><br><strong>Mad Preacher:</strong> <em>' +
                'Fantastic! You bested me, my man. And I stand true to my word. Even though my loss is relatively easy to cope with. I have other merchandise that need my attention. Sometimes I purchase things despite having a household that\'s more than "enough" – if you know what I mean. Pick up your girl at the barracks whenever you\'re ready.</em>' +
                ' ',
            );
            s.quest_miche = 14;
            text(' ');
          }
          text(' ');
          if (s.quest_miche === 14) {
            html('<br><br> Your <strong>Gambling skill (+1)</strong> has increased!');
            s.gambling += 1;
            html('<br><br>');
            include('MissionComp');
            html("<center> <strong>New NPC icon added (Preacher's Pond)!</strong> </center>");
          }
          text(' ');
        }
        text(' ');
        if (s.adpos2 >= 1) {
          el('div', { class: 'storybottom tex18px future center' }, () => {
            text(' WINS: ');
            show(s.wins, '$wins');
            text('/3 ');
          });
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.scaving === 49) {
    text(' ');
    if (s.quest_ms === 3) {
      text('  ');
      s.pic = 23;
      text(' ');
      if (s.adpos === 0) {
        html(
          " After a tedious walk, you're now standing in the great haalwood forests about ½ mile north of Darkmere Ferry. This area, called <em>" +
            'West Woods</em>' +
            ', is completely uninhabited, stretching like a dark void between Darkmere and the West Gate of Ikaanos. <br>' +
            '<br>' +
            " Eliana's carriage is supposed to pass through this area today. There's nothing more you can do than to hide and wait. <br>" +
            '<br>',
        );
        if (t.gengirl !== undefined) {
          text(' ');
          el('strong', {}, () => {
            show(t.gengirl, '_gengirl');
            text(':');
          });
          el('em', {}, () => {
            text(' Wow. These trees must be over a thousand years old! ');
            if (t.gengirlid === 1) {
              text(
                'Mr. Robert, my old Master, was always so fascinated about them. He said they could talk to him. That they were "Raana\'s antennae" or something. Haha.',
              );
            } else {
              text("Now we're about talking impressive logs here. Haha. ");
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
        s.daycount += 10;
        text(' ');
        addhours(1);
        text(' ');
      }
      text(' ');
      if (s.adpos === 1) {
        text(' ');
        s.pic = 24;
        text(' ');
        addhours(2);
        text(' ');
        s.daycount += 20;
        html(
          " You're close to dozing off as the hours rush by, the ambient birdlife acting as a comforting noise that cradles you into unwanted calmness. <br>" +
            '<br>' +
            " An occasional traveling merchant or hunter passes the road up ahead, but there's no sign of a carriage for an alarmingly long time. <br>" +
            '<br>' +
            ' Then, suddenly, you spot it! The double-seated wagon, crested with a dual eagle, just as Eliana described it! Unfortunately, one of the guards is holding a heavy assault rifle in his hands – a deadly weapon that can rip through almost any armor.  <br>' +
            '<br>' +
            ' This is your only chance to save the girl – retreating now will permanently remove her as an interactable character. ',
        );
      }
      text(' ');
      if (s.adpos === 2) {
        text(' ');
        s.pic = 25;
        text(' ');
        t.mani = true;
        text(' ');
        include('DiceRolls');
        text(' ');
        s.chance = s.manipulate;
        text(' ');
        s.chance -= s.skillroll;
        text(' ');
        s.chance -= 30;
        text(' ');
        if (s.crew >= 3) {
          s.chance += 30;
        }
        text(' ');
        if (s.crew >= 4) {
          s.chance += 10;
        }
        text(' ');
        if (s.credit >= 3000) {
          s.chance += 10;
        }
        text(' ');
        if (t.blackiehere === true) {
          s.chance += 20;
        }
        text(' ');
        if (t.aydenhere === true) {
          s.chance += 40;
        }
        text(' ');
        if (t.spacehere === true) {
          s.chance += 10;
        }
        html(
          " <strong>You:</strong> <em>Stop! This is a holdup! We'll be takin' what's inside that carriage!</em>" + ' ',
        );
        if (t.elitehere === true) {
          html('<br><br><strong>The presence of elite combat NPCs weighs heavily to your favor!</strong> ');
          if (t.aydenhere === true) {
            html(
              '<br><br><strong>Ayden:</strong> <em>Yeah, boys. You don’t want to taste this coilgun. Trust me.</em>' +
                ' ',
            );
          }
          text(' ');
        }
        html('<br><br>');
        if (s.chance >= 1) {
          text(' ');
          include('Success');
          html(
            '<br><br>' +
              ' The two men get off the wagon, with hands raised in the air. After a moment of silence, one of them pulls the startled horse boy toward him and exclaims: <br>' +
              "<br><em>We… We don’t want any trouble, okay? Fuck this! It's yours!</em><br><br>" +
              ' The trio then bolts away into the mist, which swallows them completely in a couple of heartbeats. <br>' +
              "<br> There's a whimpering sound coming from the carriage. ",
          );
          s.nocombaty = true;
          text(' ');
        } else {
          text(' ');
          include('Fail');
          html('<br><br>');
          if (t.elitehere === true) {
            text('Despite this, one');
          } else {
            text('One');
          }
          html(' of the men, holding an impressive combat knife in his hand, snarls at you and shouts: <br><br>');
          el('em', {}, () => {
            text(
              "Haha! Looks like we got ourselves a little bonus here, Micky. I'll have his weapon. You can have his boots. Kill ",
            );
            if (s.crew >= 1) {
              text('them');
            } else {
              text('him!');
            }
          });
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.quest_ms === 4) {
      text('  ');
      s.pic = 26;
      text(' ');
      if (s.adpos === 0) {
        html(
          " You're standing in the bright clearing, observing how the gun smoke trails away like snakes through the thick haalwood trunks. <br>" +
            "<br> There's a whimpering sound coming from the carriage. ",
        );
      }
      text(' ');
      if (s.adpos === 1) {
        text(' ');
        s.crash = true;
        html(
          ' You open the carriage by smashing a primitive padlock – revealing a perfume scented interior.  <br>' +
            '<br>' +
            " Further inside, you spot a pair of big, glowing eyes belonging to your real treasure, Eliana. She jumps to her feet and falls into your arms the moment she sees you. You notice that she's crying. <br>" +
            '<br><strong>Eliana:</strong> ',
        );
        el('em', {}, () => {
          text(
            "Thank you! Oh, thank you… I… I almost lost my hope that you'd show up. Especially after seeing that man's big rifle, fearing it would scare you away. ",
          );
          if (s.combaty === true) {
            text('Haha, but you obviously managed to scare them away instead. ');
            if (t.aydenhere === true) {
              text("Doesn’t surprise me though. You're riding with some pretty heavy sidekicks.");
            }
          }
        });
        html('<br><br>');
        if (t.aydenhere === true && s.combaty === true) {
          html(
            " Eliana looks appreciatively at Ayden, but turns her eyes away as she notices the man's burned skin. She then looks up at you again and says: <br>" +
              '<br>',
          );
        }
        html(
          ' <em>' +
            " When I woke up and realized that Mr. Furry had lied, things became like a horror story. Oh, I need to tell you! I… Wasn’t going there to entertain a timberlord. Mr. Furry SOLD me! That hairy bastard fucking sold me to that perverted asshole. If you'd never showed up, I'd be trapped in his dungeon for a decade. He's a real sick bastard! </em>" +
            ' ',
        );
        delete s.combaty;
        text(' ');
      }
      text(' ');
      if (s.adpos === 2 || s.adpos === 3) {
        text(' ');
        if (s.adpos === 2) {
          html(
            ' <strong>You:</strong> <em>' +
              "Dreadful. Well, Eliana. I'm here now. You're saved. The horror story had a happy ending. You're under my protection now, okay?</em>" +
              '<br><br><strong>Eliana:</strong> ',
          );
          el('em', {}, () => {
            text('Oh… (faint sobbing) Thank you, Mr. ');
            show(s.pcLastName, '$pcLastName');
            text('. Thank you so much.');
          });
          html(
            '<br><br> Her <strong>Happiness (+5)</strong> and <strong>Affection (+8)</strong>' +
              ' toward you have increased! ',
          );
          s.elisaid = 1;
          text(' ');
        }
        text(' ');
        if (s.adpos === 3) {
          html(
            ' <strong>You:</strong> <em>' +
              "Hmm.. I'm not surprised. That's a whore's life, Eli. You're living it. A gullible, fragile teenager who's the toy of more powerful men.</em>" +
              '<br><br><strong>Eliana:</strong> <em>' +
              "(faint sobbing) I… I guess you're right. Even if you're not very uplifting here. A small girl in a world that's way too dangerous for her. Ehh… Fuck… I'm really the face of destitution.</em>" +
              '<br><br> Her <strong>WILLPOWER (-5)</strong> and <strong>Happiness (-5)</strong> have decreased! ',
          );
          s.elisaid = 2;
          text(' ');
        }
        html('<br><br><strong>Eliana:</strong> ');
        el('em', {}, () => {
          text(
            "Anyway, what happens now? Can… Can I stay at your place? I'll take on a slave's duty. Things cannot get worse. ",
          );
          if (s.adpos === 2) {
            text('And I really like you.');
          }
        });
        html(
          '<br><br><em>' +
            "You'd have to settle things with Furry first, or something. His goons will start asking questions if I'm suddenly walking around like some housekeeper in Redhaven.</em>" +
            ' ',
        );
        if (t.okadd !== true) {
          html('<br><br><strong>Your household is full! You cannot take Eliana home right now!</strong>  ');
        }
        text(' ');
      }
      text(' ');
      if (s.adpos === 4) {
        html('<br><br>');
        t.call = 15;
        include('IncludeSlave');
        html(
          '<br><br><strong>Eliana:</strong> <em>' +
            "Thank you. And here's that stupid key. It's yours, as promised.</em><br><br><strong>" +
            'Grid key added to Inventory!</strong><br><br>',
        );
        if (s.owngridkey === undefined) {
          s.owngridkey = 0;
        }
        s.owngridkey += 1;
        html('<strong>Journal updated!</strong> ');
        s.quest_ms = 6;
        text(' ');
      }
      text(' ');
      if (s.adpos === 5) {
        html(
          ' <strong>You:</strong> <em>' +
            'Yeah, there is some stuff I need to take care of first. Things are pretty… stressful at home.</em>' +
            '<br><br><strong>Eliana:</strong> <em>' +
            "I understand. Hey, there's an abandoned cottage south of The Mad Preacher's castle. In the woods. I'll stay there for a couple of weeks. Should be some food lying around I can eat. If you ever find room for me, I'd be more than happy to stay at your place.</em>" +
            '<br><br><strong>Journal updated!</strong> ',
        );
        s.quest_ms = 5;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.quest_ms === 5) {
      text(' ');
      if (s.adpos === 0) {
        text(' MC returns after waiting to add. ');
      }
      text(' ');
      if (s.adpos === 1) {
        text(' ');
        s.pic = 27;
        html(
          " <strong>You:</strong> <em>Baby? It's time. Follow me to your new home.</em><br><br><strong>" +
            'Eliana:</strong> <em>' +
            "Oh thank you! I'm ready. Let me just put on my pants, okay. Oh. And here's that stupid key, in my jewelry box. It's yours!</em>" +
            '<br><br>',
        );
        t.call = 15;
        include('IncludeSlave');
        html('<br><br>');
        if (s.owngridkey === undefined) {
          s.owngridkey = 0;
        }
        s.owngridkey += 1;
        html('<strong>Grid key added to Inventory!</strong><br><br><strong>Journal updated!</strong> ');
        t.justeli = true;
        text(' ');
        s.quest_ms = 6;
        text(' ');
      }
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.scaving === 50) {
    text(' ');
    if (s.adpos === 0) {
      text(' ');
      s.quest_miche = 15;
      text(' ');
      s.pic = 61;
      html(
        ' A large stone tower consisting of three floors make out the damp barracks where The Preacher holds girls he\'s not currently "working with". <br>' +
          '<br>' +
          " A tattooed tribalist woman wearing heavy leather armor acts as the gatekeeper. She's obviously been informed of the happenings inside her Master's Hall, judging from the young, Asian girl who's standing ready with a satchel of her belongings inside the tower hallway. <br>" +
          "<br> The girl runs straight toward you, crashing into Michelle's arms. <br><br><strong>" +
          'Adrienne:</strong> <em>' +
          "Oh, God. You came! You came for me! Michelle. I love you. I… I never thought I'd get outta here.</em>" +
          '<br><br><strong>Michelle:</strong> ',
      );
      el('em', {}, () => {
        text("Oh, my sweet Adrienne. It's so good to see you! (Faint sobbing) Th… This is Mr. ");
        show(s.pcLastName, '$pcLastName');
        text(", he's responsible for saving you");
        if (s.prefuck >= 1) {
          text(' - even if I had to… make some sacrifices too (painful grin)');
        }
        text('. I hope my Master has a place for you at our household.');
      });
      html('<br><br><strong>Adrienne:</strong> ');
      el('em', {}, () => {
        text('Thank you so much, Mr. ');
        show(s.pcLastName, '$pcLastName');
        text(
          ". Thank you for saving my life. It's been really… horrible here. No books, no coffee… Nothing. Just… stone, and dust and… those scary-looking guards… I'll find some way to repay you – I promise. I think I can be a pretty good accountant in your household. First, we should get outta here.",
        );
      });
      html(
        '<br><br><strong>New household parameters added!</strong><br><em>Not having</em>' +
          " Adrienne assigned to your household increases Michelle's <strong>" +
          'Happiness and Affection deterioration</strong>' +
          '. The opposite is true as long as Adrienne has an assigned status. ',
      );
    }
    text(' ');
    if (s.adpos === 1) {
      html(' <strong>You:</strong> ');
      el('em', {}, () => {
        text('Welcome to House ');
        show(s.pcLastName, '$pcLastName');
        text(
          ", Miss Keller. We will be like one big, happy family – if I choose to assign you. There's a bed ready for you back in Redhaven – where our mansion lies.",
        );
      });
      s.pic = 62;
      html('<br><br><strong>Adrienne:</strong> ');
      el('em', {}, () => {
        text('Thank you so much, again, Mr. ');
        show(s.pcLastName, '$pcLastName');
        text(". I guess Redhaven will have to do for now. Let me just get my belongings, then I'm ready.");
      });
      html(
        "<br><br> Adrienne's <strong>WILLPOWER (+2)</strong>, <strong>Happiness (+5)</strong> and <strong>" +
          'Affection (+2)</strong> toward you have increased! ',
      );
    }
    text(' ');
    if (s.adpos === 2) {
      html(
        ' <strong>You:</strong> <em>' +
          "I know that you're not technically a slave – in fact, you're almost a noblewoman, with her own rights and everything. But understand that there will be no pussy-holding back at my home – if I decide to assign you. I'll require something in return as payment for you staying with us.</em>" +
          '<br><br><strong>Adrienne:</strong> <em>' +
          'Of… Of course, Sir. I… I can look after the yard, or… whatever you want me to do really. I have no other place to go.</em>' +
          "<br><br> Adrienne's <strong>WILLPOWER (-2)</strong> and <strong>Affection (-2)</strong>" +
          ' toward you have decreased! ',
      );
      s.pic = 62;
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.scaving === 51) {
    text(' ');
    if (s.adpos === 0) {
      text(' ');
      s.pic = 63;
      html(
        " As you step out from Aimee's store and walk past an overgrown park, you notice a rather loud scene down in an overgrown deadend to one of the many abandoned houses around here. <br>" +
          "<br> It's that girl, Dakota, getting hassled by two teenage boys. <br><br><strong>" +
          'Older boy:</strong> <em>' +
          "It's time for you to pay up, Dakky. Don’t wanna get the factory treatment now, would you?</em><br>" +
          '<br><strong>Dakota:</strong> <em>' +
          "Fuck you, dork. I don’t have your money. And I'm not gonna pay a single chim, you hear?</em> ",
      );
    }
    text(' ');
    if (s.adpos === 1) {
      text(' ');
      s.pic = 64;
      html(
        " <strong>You:</strong> <em>Hey, guys! What's going on here?</em><br><br>" +
          ' The oldest of the two boys, with a noticeable burn mark above his right eye, gives you a defiant look before responding in a broad Westside dialect. <br>' +
          '<br><strong>Boy:</strong> ',
      );
      el('em', {}, () => {
        text("This whore owes us money, yo. She's gonna pay it in one way or another. ");
        if (s.credit >= 1500 || t.aydenhere === true || t.blackiehere === true) {
          text('And yo…');
          t.oops = true;
        } else {
          text("And you better not interfere, mister. This here's our turf. We're the Jaggernics.");
        }
      });
      text(' ');
      if (t.oops === true) {
        html(
          "<br><br> The boy suddenly understands what kind of crew he's talking to. <br><br><strong>" +
            'Boy:</strong> <em>' +
            "But hey. Ehm, guys, we're clean, yo. This here's nothin' okay. We'll deal with it later.</em> ",
        );
        if (t.aydenhere === true) {
          html(
            '<br><br><strong>Ayden:</strong> <em>' +
              "Cute. The Jaggernics? You're the ones who like to assault ten-year-old girls, right? I think I've heard about you.</em>" +
              "<br><br> They boy looks up at Ayden, obviously fully aware about the legend he's talking to. <br>" +
              '<br><strong>Boy:</strong> <em>' +
              "Ehm, no Sir. We're good peps. I promise. Okay, we see here's gonna leave now, yo. Catch you later, pals.</em>" +
              ' ',
          );
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 2) {
      text(' ');
      include('DiceRolls');
      text(' ');
      t.mani = true;
      text(' ');
      s.chance = s.manipulate;
      text(' ');
      s.chance += s.manipulate;
      text(' ');
      s.chance += s.masterage;
      text(' ');
      if (t.aydenhere === true) {
        s.chance += 150;
      }
      text(' ');
      if (t.blackiehere === true) {
        s.chance += 100;
      }
      text(' ');
      if (s.credit >= 1000) {
        s.chance += 50;
      }
      text(' ');
      if (s.crew >= 2) {
        s.chance += 50;
      }
      html(
        ' <strong>You:</strong> <em>' +
          "If you ever touch a hair on this girl's head, I'll come looking for you. And I'm going to enjoy expanding that burn-mark of yours, making sure it covers your entire face. Understood?</em>" +
          '<br><br>',
      );
      if (s.chance >= 1) {
        text(' ');
        include('Success');
        html(
          '<br><br>' +
            " The boy's confidence is obviously paper-thin as you're able to ram through it easily with your hard words. He responds like a dog that's just been beaten by his cruel master. <br>" +
            '<br><strong>Boy:</strong> <em>' +
            "(Gulp) Yes, Sir. We won't… we won't disturb her again. I swear it on my Mother's grave. Dun' hurt us, okay? We'll let everythin' be as it is.</em>" +
            ' ',
        );
      } else {
        text(' ');
        include('Fail');
        html(
          '<br><br><strong>Boy:</strong> <em>' +
            "Hey, whimp, no need to get all fuzzy. Alright. We'll go. But this here's far from finished. Philip, let's scram!.</em>" +
            ' ',
        );
      }
      html(
        '<br><br>' +
          ' The older boy pulls the younger kid toward him and starts walking away, trying to look strong, despite the air of failure resting above his shoulders. ',
      );
      s.adpos = 4;
      text(' ');
    }
    text(' ');
    if (s.adpos === 3) {
      html(
        ' <strong>You:</strong> <em>What does this girl owe you?</em><br><br><strong>Boy:</strong> <em>' +
          'Well, this here little snatch needs to pay me $50 silver bucks if she want the Jaggernics off her head.</em>' +
          "<br><br><strong>Dakota:</strong> <em>You're such a loser, Shaun. It was five bucks, okay?</em><br>" +
          '<br><strong>Shaun:</strong> <em>' +
          "Shut up, Dakota. I work with interest. There's no successful business man who doesn’t. </em><br><br>" +
          "<strong>You:</strong> <em>Alright, alright, here's 50 bucks. Now scram, boys.</em>",
      );
      s.adpos = 4;
      html(
        '<br><br><strong>Shaun:</strong> <em>' +
          "Well, then everything's settled, yo. Great doing business with ya. Philip, let's scram.</em><br><br>" +
          '<strong>50 dollars removed from Inventory.</strong> ',
      );
      s.take = true;
      text(' ');
      s.cash -= 50;
      text(' ');
    }
    text(' ');
    if (s.adpos === 5) {
      html(' <strong>You:</strong> <em>Hey. Who were those guys?</em><br><br>');
      if (t.aydenhere === true) {
        html(
          " Dakota's scared eyes wander between you and the glistering hero, Ayden, who've just saved her from a very unpleasant afternoon. <br>" +
            '<br>',
        );
      }
      html(
        ' <strong>Dakota:</strong> <em>' +
          "Oh. It's you. Mr. customer. Thank you. Thank you for helping me. I… I didn’t see them coming. I'm usually not this sloppy. … Those two nerds are the leaders of a gang of urchins. They try to act all tough and brawny but they're really just weird kids who're pretending to be space marines.</em>" +
          '<br><br><strong>You:</strong> <em>' +
          'I see. In either case, this is a dangerous place for a young girl to walk around alone. You should stay with your sister.</em>' +
          '<br><br><strong>Dakota:</strong> <em>' +
          "(fake smile) You're so right, Sir. I should… I'll not do this stupid thing again, I… promise.</em> ",
      );
      s.pic = 65;
      text(' ');
      s.aimstore[1] = 2;
      text(' ');
    }
    text(' ');
    if (s.adpos === 6) {
      text(' ');
      if (s.adpos2 !== 1 && s.adpos3 !== 1) {
        html(
          ' <strong>You:</strong> <em>' +
            "I bet you won't (smile). Anyway. I could help you; you know. You and your sister. I'm the guy you should talk to if you'd need protection or an investor that won't leave you impoverished.</em>" +
            '<br><br><strong>Dakota:</strong> <em>' +
            "You know… You strike me as different. Not like all the other guys who usually come down here trying to act all funny and dominant. That's positive, I guess. I'll leave a good word for you at my sister's place. Well, me and my sister's place.</em>" +
            ' ',
        );
      }
      text(' ');
      if (s.adpos2 === 1 && s.action1 !== true) {
        html(
          ' <strong>You:</strong> <em>Are you two living alone?</em><br><br><strong>Dakota:</strong> <em>' +
            "Ehm. Well, yeah. And we're damn good at it too. Our parents, who were also merchants, died when I was about ten or so. But I've gotten over it. It's more common to have a dead parent than not down here. Both me and my sis are born in Stokke Hills. We're of hardy \"stokk\" (laughter). </em>" +
            ' ',
        );
        s.action1 = true;
        text(' ');
      }
      text(' ');
      if (s.adpos3 === 1 && s.action2 !== true) {
        html(
          ' <strong>You:</strong> <em>So, your older sister. Aimee. Tell me about her, if you want to.</em><br>' +
            '<br><strong>Dakota:</strong> <em>' +
            "Haha, my sister? What do you wanna know? She's not the funniest girl to be around, I'm afraid. All focused on business and making money. No fun. She's way older than me. 26. I'm just 17. But our age difference wasn’t because our parents grew sick of each other. No, we had two brothers in the middle there… both died in The Border Wars. So not many of us Moorheads are left (strained smile).</em>" +
            ' ',
        );
        s.action2 = true;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 7) {
      html(
        ' <strong>You:</strong> <em>' +
          'Alright. I have some business of my own to attend to. Take care, and stay safe!</em><br><br><strong>' +
          'Dakota:</strong> <em>I will. Thanks again for everything!</em><br><br>' +
          " You watch how the young girl quickly bolts into an alley on the opposite side of the overgrown street you're standing on. She's gone like a scared rat inside an abandoned factory. ",
      );
      if (t.genmerc !== undefined) {
        html('<br><br>');
        el('strong', {}, () => {
          show(t.genmerc, '_genmerc');
          text(':');
        });
        html(" <em>I give that girl two years, tops. Then she'll be either enslaved or dead.</em> ");
      }
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.scaving === 52) {
    text(' ');
    t.ran = random(1, 3);
    text(' ');
    s.pic = 66;
    text(' ');
    if (s.action6b === true) {
      html(' <strong>Dakota:</strong> ');
      el('em', {}, () => {
        text(' ');
        if (t.ran === 1) {
          text('Alright. Catch you later. I need to get this leather armor cleaned up.');
        }
        text(' ');
        if (t.ran === 2) {
          text("Thanks for the… opportunity to learn, mast… Mister. Until next time. … Go! Aimee can't see you here. ");
          if (s.masterage >= 40) {
            text(
              "She'll think you're just a horny old dude looking for young girls. Now, ehm, that's maybe not so far from the truth (laughter).",
            );
          }
        }
        text(' ');
        if (t.ran === 3) {
          text('Catch you later, dork. (Laughs) Just kidding. Hey, thanks. I hope you enjoyed me (wink).');
        }
        text(' ');
      });
      text(' ');
      s.action6b = false;
      text(' ');
      t.nobel = true;
      text(' ');
    }
    text(' ');
    if (s.adpos === 0 && t.nobel !== true) {
      html(' <strong>Dakota:</strong> ');
      el('em', {}, () => {
        text(' ');
        if (s.quest_aim === undefined) {
          text(' Oh. Hello. Mr. Customer. How can I help you? Having trouble with the Jaggernics? ');
        } else {
          text(' ');
          if (s.quest_aim <= 7) {
            text(' ');
            if (t.ran === 1) {
              text('Thank you so much, Mr. ');
              show(s.pcLastName, '$pcLastName');
              text(', for saving me from those assholes. I owe you my life.');
            }
            text(' ');
            if (t.ran === 2) {
              text('Hey, my savior (smile). Thanks again, man.');
            }
            text(' ');
            if (t.ran === 3) {
              text("Hello! If it isn't my best friend! Haha. What do you want?");
            }
            text(' ');
          } else {
            text(' ');
            t.ran = random(1, 5);
            text(' ');
            if (t.ran === 1) {
              text('Well, if it isn’t my savior. And secret teacher (wink). How can I help you?');
            }
            text(' ');
            if (t.ran === 2) {
              text("Oh… You're back already? I still feel the taste of you inside my mouth (smile).");
            }
            text(' ');
            if (t.ran === 3) {
              text("Hello, Sir. Can't keep that thing away from me (smile)?");
            }
            text(' ');
            if (t.ran === 4) {
              text(
                'Oh, hello! I was just thinking about you. Mostly about your lower body, if you want me to be honest.',
              );
            }
            text(' ');
            if (t.ran === 5) {
              text("Hello! Welcome back. I've missed you.");
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
      });
      text(' ');
    }
    text(' ');
    if (s.adpos === 1) {
      html(' <strong>You:</strong> ');
      el('em', {}, () => {
        if (s.quest_aim === 7) {
          text("How about we continue where we left off last time? I can't get that cute body of yours off my mind.");
        } else {
          text("Hey, Dakota (smile). Why don’t we continue working on your oral skills? How's that jaw?");
        }
      });
      html('<br><br>');
      t.ran = random(1, 3);
      html('<strong>Dakota:</strong> ');
      el('em', {}, () => {
        text(' ');
        if (s.quest_aim === 7) {
          text(
            " I… I can't get you outta my head either. That was really special. But my mo… my sister is all over me. A fucking nuisance. She was not happy with the mess we left after the party. Downstairs that is. Not in my room. I cleaned the sheets myself. So… Let's… Ehm, let's head out to the alley behind our houses, okay. We could… Maybe practice that oral thing we talked about? If we're really quiet. ",
          );
        } else {
          text(' ');
          if (t.ran === 1) {
            text(
              "Haha. Last time was really sloppy, Sir (smile). I think I can do better. Yeah, let's head out to the alley again. ",
            );
            if (s.masterage >= 35) {
              text("I just love the feeling of an older man teaching me stuff. It's so… Hot.");
            }
          }
          text(' ');
          if (t.ran === 2) {
            text(
              "Okay, but you know the drill. Let's go to the alley. And don’t moan like you did last time. What if Aimee saw us?",
            );
          }
          text(' ');
          if (t.ran === 3) {
            text(
              "I'd love to. I'm getting better and better. Shall do it back in the alley again? Haha, mister, you're turning me into such a slut.",
            );
          }
          text(' ');
        }
        text(' ');
      });
      html('<br><br><strong>You:</strong> <em>Of course. After you.</em> ');
      s.pic = 84;
      text(' ');
    }
    text(' ');
    if (s.adpos === 2) {
      text(' ');
      if (s.quest_aim === 7) {
        html(
          " Dakota pulls you out to a desolated alleyway between the store and a storage building that's holding all the merchandise you've recently purchased for the two sisters to sell. <br>" +
            '<br><strong>Dakota:</strong><em>' +
            "What's up with that creepy cloak? Feels like I'm dating an old college professor or something. Haha.</em>" +
            '<br><br>' +
            ' Hesitantly, Dakota goes down on her knees and hurries to pull your hardon out from your underpants. The ',
        );
        if (s.cock >= 3) {
          text('huge');
        }
        html(
          ' thing is rock-hard already and she takes the tip of it into her mouth right away. <br><br><strong>' +
            'Dakota:</strong> ',
        );
        el('em', {}, () => {
          text("Like this? You want me to play with my tongue around the… what's it called? The top? ");
          if (s.masterfilth <= 19) {
            text("Eew… Is it supposed to taste like this? Like… an old market apple? I guess I'll get used to it.");
          }
        });
        html('<br><br>');
        if (s.masterfilth <= 19) {
          text('Despite the filth covering your body, ');
        }
        html(
          "Dakota starts working your cock like it's the most natural thing, even if her skills are woefully ignorant. There're no signs she'll try to deepthroat it either, taking the head no longer than an inch or two inside her mouth. <br>" +
            '<br>' +
            " The combination of Dakota's cuteness, her effort to put on a pair of string panties and her youthful moans are enough to bring you to ejaculation surprisingly fast - ",
        );
        if (s.owneli === 1) {
          text("almost as quickly as that whore from Furry's, Eliana, could do on one of her good days. ");
        } else {
          text('just like any skilled prostitute you could hook up with in Dockgrave tavern.');
        }
        text(
          " The thing with this girl, however, is that you're the first man ever to violate her mouth with a dick. ",
        );
      } else {
        html(
          " Dakota pulls you out into the alleyway after removing her leather pants - revealing the same sexy string panties as she wore last time. It's cute, almost like she's dressed herself up for a show. <br>" +
            '<br><strong>Dakota:</strong>',
        );
        el('em', {}, () => {
          text(' ');
          if (s.quest_aim === 8) {
            text(
              "(Sigh) Aimee is all over me again. She wants me to wipe the floors downstairs. All of them! That'll take like… two fucking hours. We need to be quick this time, okay? She's looking for me. Alright. Watch this, Mr. ",
            );
            show(s.pcLastName, '$pcLastName');
            text('.');
          }
          text(' ');
          if (s.quest_aim === 9) {
            text(
              "Mmh… Okay, Mister (smile). Let's try this again, shall we? I have a couple of new ideas I wanna try.",
            );
          }
          text(' ');
          if (s.quest_aim >= 10) {
            text("Okay, I feel I'm getting better at this. But please instruct me if I'm doing something wrong. ");
            if (s.quest_aim === 10) {
              text(
                '(Whisper) You wanna know what I did last night? I touched myself, down there, while thinking about your cock (smile). I was so horny I couldn’t sleep!',
              );
            }
          }
          text(' ');
        });
        html('<br><br>');
        if (s.quest_aim === 8) {
          html(
            "Despite the nervousness of getting caught by Aimee, the two of you enjoy a great ten-minute session in the dilapidated alley, with Dakota working your hardon with a completely new form of devotion. It's far from great, but she really tries – even if anything deeper than two inches instantly causes her to retch. <br>" +
              '<br> Suddenly, a slush of precum starts tunneling its way up your shaft! ',
          );
        }
        text(' ');
        if (s.quest_aim === 9) {
          html(
            "And it feels indeed as if Dakota's been practicing. Her tongue is suddenly alive all over your shaft, feeling like a slithering snake trying to engulf a way-too-large prey. She even manages to take your manhood all the way to the back of her throat once, even if it causes her eyes to fill up with tears. <br>" +
              '<br> Unfortunately, the dance is brought to an end all too quickly! ',
          );
        }
        text(' ');
        if (s.quest_aim >= 10) {
          html(
            "Dakota starts blowing your manhood with a devotion that's delightful and energizing. She knows which parts to press, even if there are still many gaps in her repertoire of experience and skills.  <br>" +
              '<br>' +
              " There's no question her warm mouth is a new favorite hole of yours – as always, you barely break the seven minute mark before it's time to fill it up with your hot jizm again! ",
          );
        }
        text(' ');
      }
      text(' ');
      s.pic = 85;
      text(' ');
      s.stampoints -= 1;
      text(' ');
      addmins(12);
      text(' ');
      s.daycount += 2;
      text(' ');
    }
    text(' ');
    if (s.adpos === 3) {
      text(' ');
      if (s.quest_aim === 7) {
        html(
          " Dakota looks as if she's been hit in the face by a robber – appalled, shocked and disgusted all at the same time, while still trying her best to keep it inside her mouth. <br>" +
            '<br><strong>Dakota:</strong> ',
        );
        el('em', {}, () => {
          text('Aww… F… Damn… ');
          if (s.load >= 2) {
            text(
              'That was much, much more than I thought it would be. By the Moons (spitting sound)… This could feed a small girl like me for a day.',
            );
          } else {
            text('Oow… The taste. (muffled voice) I dunno if I really like it (spit).');
          }
          html(
            '<br><br>' +
              'But… I did good, didn’t I? Amanda, one of my old friends, used to say that getting a man squirting his white load is a sign that you have a skillful tongue!',
          );
        });
        html('<br><br><strong>You:</strong> <em>Dakota. That was great, especially for a first timer.</em> ');
      } else {
        html(
          " You grab hold of Dakota's head this time, wanting her to learn how to take the entire load of a man without spitting anything out. The goo fills her mouth in an instant, pumping it full of hot manjuices in five large squirts. <br>" +
            '<br>',
        );
        if (t.ran === 1) {
          text(' With shivers of disgust, she actually manages to gulp all of it down. ');
        }
        text(' ');
        if (t.ran === 2) {
          text(
            'She has to fight an onset of nausea, but actually manages to gulp most of it down after a few failed attempts that leaves droplets of cum dangling from her chin.',
          );
        }
        text(' ');
        if (t.ran === 3) {
          text(
            "About half of your jizm trails out from the sides of her mouth as emotions of disgust and loyalty fights inside the flailing girl, who desperately tries to complete her mission in a satisfying way. She'd probably throw it up if it wasn’t for your firm hold around her head, which works both as a calming and demanding reassurance that there's only one proper way to finish this session.",
          );
        }
        html('<br><br> Long strings of cum ');
        if (s.ran === 2) {
          text('also');
        }
        html(
          ' land on her leather armor as your manhood leaves her mouth, looking like a wet snake emerging from its nest. Dakota has to cough a couple of times before regaining her composure.  <br>' +
            '<br><strong>Dakota:</strong> ',
        );
        el('em', {}, () => {
          text(' ');
          if (t.ran === 1) {
            text(
              "Oh... Shit. Is this really how it's supposed to be? It feels like I'm going through a… marathon or something. Haha. Well, at least you look pleased, Sir (smile).",
            );
          }
          text(' ');
          if (t.ran === 2) {
            text(
              "Wow! That was so hot. I know I'm crying, but it's not because I'm sad. I just cry when someone tries to choke me, haha.",
            );
          }
          text(' ');
          if (t.ran === 3) {
            text(
              "Was that good? Was I good? Please, I really want you to enjoy yourself. I don’t want you to stop coming here. I'm so thankful that you're teaching me about oral sex, Mr. ",
            );
            show(s.pcLastName, '$pcLastName');
            text('.');
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (s.aimstore[1] <= 79) {
        html("<br><br> Dakota's <strong>Affection (+2)</strong> toward you has increased! ");
        s.aimstore[1] += 2;
        text(' ');
      }
      text(' ');
      s.cumbuild = 0;
      text(' ');
      s.hascummed = true;
      text(' ');
      s.pic = 86;
      text(' ');
      if (s.quest_aim <= 49) {
        s.quest_aim += 1;
        html("<br><br>Dakota's <strong>Oral experience (+1)</strong> has increased!");
      }
      text(' ');
      s.action6b = true;
      text(' ');
    }
    text(' ');
    if (s.adpos === 7) {
      html(
        ' After discussing with Aimee about the possibility of taking Dakota in as a full servant to your household, the older sister responds positively: <br>' +
          '<br><em>' +
          "I wouldn’t see anything wrong with that. Dakota is not really store-material if you know what I mean and ehm, I'm beginning to fear that her potential will be wasted if she stays here. And somehow, I know she'll be in good hands – hands that can teach her the adult world better than me. But in the end, it's all up to Dakota.</em>" +
          '<br><br><strong>Dakota:</strong> ',
      );
      el('em', {}, () => {
        text(' ');
        if (s.aimstore[1] >= 60) {
          text(' Yeah. That sounds great! Me and Mr. ');
          show(s.pcLastName, '$pcLastName');
          text(
            ' here have gotten on famously together already and… it would be truly awesome if I could become his (smile). ',
          );
          t.ai = true;
          text(' ');
        } else {
          text(' Ehh… I like Mr. ');
          show(s.pcLastName, '$pcLastName');
          text(" and everything, he's been very kind, but I don’t think I'm ready yet, I'm afraid. ");
        }
        text(' ');
      });
      html('<br><br>');
      if (t.ai === true) {
        html(' <strong>Aimee:</strong> ');
        el('em', {}, () => {
          text("And you've thought about what it means? Signing up as Mr. ");
          show(s.pcLastName, '$pcLastName');
          text("'s servant? That you'll have to do everything he says? You'll technically be a slave.");
        });
        html('<br><br><strong>Dakota:</strong> ');
        el('em', {}, () => {
          text('Stop acting like my fucking mother, okay? I\'m old enough to understand what that "means". Mr. ');
          show(s.pcLastName, '$pcLastName');
          text(" is one of my best friends. He'll treat me just fine. You're jealous, admit it.");
        });
        html(
          '<br><br><strong>Aimee:</strong> <em>' +
            "Well, I think you'll get what you deserve – but now, you'll have to earn it, without playing the little sister card like you normally do.</em>" +
            '<br><br> Dakota gives Aimee the finger while looking up at you, smiling broadly. ',
        );
        if (t.okadd === true) {
          text(' ');
        } else {
          html("<br><br><em><strong>Your household is full! There's no room for Dakota right now.</strong></em> ");
        }
        text(' ');
      } else {
        html(
          ' <strong>' +
            "Dakota's Affection needs to be at least 60+ before she's ready to join your household!</strong>  ",
        );
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 8) {
      html(' <strong>Dakota:</strong> <em>Great! Let me just go get my things.</em><br><br><br>');
      t.call = 16;
      include('IncludeSlave');
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.scaving === 53) {
    text(' ');
    s.pic = 67;
    text(' ');
    if (s.adpos !== 1) {
      html('<br>');
      if (s.aca_disp <= 99 || s.aca_disp === undefined) {
        html('<center><div class="red 16px">NOTE!</div></center><br>');
        el('center', {}, () => {
          el('em', {}, () => {
            el('strong', {}, () => {
              text('Terminating an Academy assignment will cost you ');
              if (s.credit >= 1000) {
                text('500');
              } else {
                text('300');
              }
              text(' Influence points!');
            });
          });
        });
      } else {
        html(
          '<center><div class="green 16px">EXPECTATIONS FULFILLED!</div></center><br><center> <em><strong>' +
            'Your many good deeds and long commitment to the Academy will negate any Influence losses caused by terminating your assignment!</strong>' +
            '</em></center>',
        );
      }
      text(' ');
    } else {
      html('<center><div class="red 16px">ASSIGNMENT TERMINATED!</div></center><br>');
      el('center', {}, () => {
        el('strong', {}, () => {
          text(' ');
          if (s.aca_disp <= 99 || s.aca_disp === undefined) {
            text(' ');
            if (s.credit >= 1000) {
              text(" You've lost 500 Influence points!");
              s.credit -= 500;
              text(' ');
            } else {
              text(" You've lost 300 Influence points!");
              s.credit -= 300;
              text(' ');
            }
            text(' ');
          } else {
            text(' The professors are sorry to see you go but respect your decision to leave the academic world.  ');
          }
          text(' ');
        });
      });
      s.aca_work = 0;
      s.aca_disp = 0;
      delete s.aca_days;
      delete s.aca_count;
      delete s.aca_lost;
    }
    text(' ');
  }
  text(' ');
  if (s.scaving === 54) {
    text(' ');
    if (s.adpos === 0) {
      text(' ');
      s.pic = 68;
      html(
        " A woman, who you've become quite familiar with lately, interrupts your exit out to Redhaven and almost pushes you back inside. She looks distressed – her face covered in dust and sweat. <br>" +
          '<br><strong>Aimee:</strong> ',
      );
      el('em', {}, () => {
        text("Oh, by The Moons. I'm lucky I caught you here, Mr. ");
        show(s.pcLastName, '$pcLastName');
        text('. I… I need your help. Something terrible has happened.');
      });
      text(' ');
    }
    text(' ');
    if (s.adpos === 1) {
      html(
        ' <strong>You:</strong> <em>Hey, calm down! What happened to you? Is everything alright?</em><br><br>' +
          ' Aimee gathers her breath for a few seconds before looking up at you. <br><br><strong>' +
          'Aimee:</strong> ',
      );
      el('em', {}, () => {
        text(
          "No. It's not alright! It's Dakota. She's been kidnapped! By a gang of Stokke bandits. They… Two of them came a night ago. Said that something terrible would happen if I didn't pay them a 50% tribute. Insane… ",
        );
        if (s.aimstore[3] >= 2) {
          text('Our security guards threw them out, which, of course, made the bandits furious.');
        }
        html(
          ' Later that night, they snatched Dakota as she was getting water from the Larson well. <br><br>' +
            "I received word this morning… That… That they'll sell her as a slave up north if I don't hand over my business to them. They want it all. Everything you've invested. I know the Skyguard won't bother. Those bandits are probably paying freebooter's holding anyway. Please, I need your advice? What can I do?",
        );
      });
      text(' ');
    }
    text(' ');
    if (s.adpos === 2) {
      html(
        ' <strong>You:</strong> <em>' +
          "Where are these bandits holding out? Let me investigate this matter. I'll make sure Dakota returns home safely.</em>" +
          '<br><br><strong>Aimee:</strong> ',
      );
      el('em', {}, () => {
        text('Oh, thank you, ');
        show(s.pcFirstName, '$pcFirstName');
        text('… I… I mean Mr. ');
        show(s.pcLastName, '$pcLastName');
        text(
          ". I'll gladly be indebted for the rest of my life. I will make this up to you. As long as they don't hurt Dakota. … The assholes occupy an abandoned assembly plant about 400 yards west of my store. You can't miss it. Please, be careful!",
        );
      });
      html('<br><br><br>');
      t.questname = 'A Sisterly Dilemma';
      include('QuestStart');
      text(' ');
      s.aimloot = 1;
      text(' ');
      s.aimloot2 = 1;
      text(' ');
      s.quest_aim = 3;
      text(' ');
      s.pic = 69;
      text(' ');
    }
    text(' ');
    if (s.adpos === 3) {
      html(
        ' <strong>You:</strong> <em>' +
          "Fuck. Ehm. I don’t know how to tell you this, Aimee, but bandits are really not my thing. I'm sorry. The only option I see here is that you hand over your store – if you want Dakota back relatively unscathed.</em>" +
          '<br><br><strong>Aimee:</strong> <em>' +
          "I guess you're right. There's really no hope for Stokke Hills it seems. Now all those resources and merchandise will fall into the hands of raiders.</em>" +
          '<br><br><strong>Location (Aimee\'s Goods) removed!</strong><br><div class="red"><strong>' +
          'Control (Ikaanos): -4</strong></div><br><br><strong>Aimee:</strong> <em>' +
          'Thank you for at least trying to get us up on our feet. I will never forget your generosity.</em> ',
      );
      s.ikacont -= 4;
      text(' ');
      s.aimstore = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
      text(' ');
      s.quest_aim = 99;
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.scaving === 55) {
    text(' ');
    if (s.adpos === 0) {
      html(
        " You're standing outside the old Stokke Hills Assembly Plant. <br><br>" +
          'This once great facility became abandoned over a century ago when the last of the Red River flooding control centers ceased to function, turning all districts south of Marston Avenue unstable for anything taller than two stories.  ',
      );
      addmins(12);
      s.daycount += 2;
      text(' ');
      s.pic = 70;
      text(' ');
    }
    text(' ');
    if (s.adpos === 1) {
      html(
        " You're standing in a huge corridor that connects all three buildings belonging to the Stokke Hills Assembly Plant.  <br>" +
          "<br> There's a door leading in to an old office from here. <br><br>" +
          ' You can also continue further into the building through the corridor.  ',
      );
      s.pic = 71;
      text(' ');
    }
    text(' ');
    if (s.adpos === 2) {
      text(' ');
      s.pic = 72;
      text(' ');
      if (s.aimloot !== 2 && s.aimloot2 !== 2) {
        html(
          " You're standing in an impressive foyer-combined-office room. The chamber is only a decade or so away from total collapse – with large holes in the ceiling and puddles of water everywhere. <br>" +
            '<br>',
        );
      }
      text(' ');
      if (s.aimloot === 1 && s.aimloot2 !== 2) {
        html(
          "There are a few things in here that could be used as crafting materials, despite the location's popularity among scavengers.<br>" +
            '<br>',
        );
      }
      text(' ');
      if (s.aimloot === 2) {
        html(
          ' <strong> 14 units of Merchandise added to Inventory.<br> 5 Fasteners added to Inventory<br>' +
            ' 6 units of Scrap metal added to Inventory. </strong> ',
        );
        t.nosh = true;
        text(' ');
        s.take = 1;
        text(' ');
        s.swag += 14;
        s.connect += 5;
        s.scrap += 6;
        text(' ');
        addmins(12);
        s.daycount += 2;
        text('  ');
        delete s.aimloot;
      }
      text(' ');
      if (s.aimloot2 === 1 && t.nosh !== true) {
        text(
          'There are some old pre-severance plaques still hanging on the walls. The plaques are covered in strange letters and numbers.',
        );
      }
      text(' ');
      if (s.aimloot2 === 2 && s.aimloot !== 2) {
        html(
          ' You spend about 15 minutes absorbing the content of the plaques, which is indeed pre-severance, or even pre-space age, detailing the efforts of the Grinder family who rose to prominence during the immediate aftermath of the third world war in the late 2040s. <br>' +
            '<br>' +
            ' The plaques give you a unique insight into the post-war world of that era – when a large part of Eastern and Central Europe lay in ruins, providing the birthing soil for new families such as Esterhazy, Levine and Grinder. The Grinders built many of the colony ships that travelled through the quantum gates and even established manufacturing plants on the newly discovered planets.  <br>' +
            "<br> You're currently standing in the desolated remnants of one of those plants.  ",
        );
        delete s.aimloot2;
        addmins(12);
        s.daycount += 2;
        html('<br><br>Your <strong>Academics skill (+1)</strong> has increased! ');
        s.aca += 1;
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 3) {
      html(
        ' You continue through the dilapidated corridor for about five minutes, trudging carefully over chunks of concrete and sharp pieces of nanite-glass. <br>' +
          '<br>' +
          " Suddenly, a loud male voice breaks the eerie silence in the factory building. Further up ahead, about 50 yards or so, you're able to distinguish a conversation between at least two men. <br>" +
          '<br> You can either approach them abruptly or sneak up silently. ',
      );
      s.pic = 711;
      text(' ');
    }
    text(' ');
    if (s.adpos === 4) {
      text(' ');
      include('DiceRolls');
      text(' ');
      t.stealth = true;
      text(' ');
      s.chance = s.masterstealth;
      text(' ');
      s.chance -= s.skillroll;
      text(' ');
      if (s.crew >= 4) {
        s.chance -= 15;
      }
      html(
        ' You move carefully forward, observing every rock and every shard of glass or metal that could potentially reveal your presence to the unknown men up ahead. <br>' +
          '<br>',
      );
      if (s.chance >= 1) {
        text(' ');
        include('Success');
        html(
          '<br><br>' +
            ' You manage to sneak all the way up to the entrance of the room – where you observe three… no, four men, dressed just like scavenger-raiders, with rifles, swords and daggers hanging from their sides. <br>' +
            '<br>' +
            " The thing that really reveals their bandit nature, however, is the teenage girl bound to a steam pipe that emerges from one of the walls. It's Dakota! She looks bruised, but more alive than ever! <br>" +
            '<br><strong>Dakota:</strong> <em>' +
            "Get your filthy hands off me, asshole. How many times do I have to tell you! She'll never give you our house. It belonged to our parents!</em>" +
            '<br><br><strong>Bandit:</strong> <em>' +
            "Shut the fuck up, okay? Haha. You're so fuckin' dumb. Two girls trying to tame the old Stokke Hill? Idiotic. We'll have your quaint little store. But we'll also sell both you and that redhead as slaves up north. Walkin' next to a fancy Lake Lord that'll use you at his own leisure. See this as a life's lesson, cunt. When you're set free in 20 years or so.</em>" +
            ' ',
        );
        s.action3 = true;
        text(' ');
        s.pic = 74;
        text(' ');
      } else {
        text(' ');
        include('Fail');
        html(
          '<br><br>' +
            " It's either recklessness or the size of your crew that gives you away! As you're about to turn left into a new hallway, you're spotted by one of the men, who's able to summon the rest of his crew in a matter of seconds. <br>" +
            '<br><strong>Bandit:</strong> <em>' +
            "Hey, you there.  I dunno who you are or what yer doing here by ye better get lost or I'll make sure you leave this world bein' throttled by your own pecker! This is our turf. Understood?</em>" +
            '<br><br>' +
            " Despite the unwanted situation, you let out a sigh of relief when you spot none other than Dakota, hanging from one of the steam pipes inside the room. She looks bruised, but at least she's alive! ",
        );
        s.action4 = true;
        text(' ');
        s.pic = 73;
        text(' ');
      }
      text(' ');
      addmins(6);
      s.daycount += 1;
      text(' ');
    }
    text(' ');
    if (s.adpos === 5) {
      text(' ');
      if (s.action3 !== true) {
        text(
          ' Slowly and methodically, you approach the gang of bandits, who place themselves in a defensive line the moment their eyes land on you, obviously ready to defend their turf. ',
        );
        if (s.action4 === true) {
          html(
            '<br><br><strong>Bandit:</strong> <em>' +
              "Speakin' of vermin. This here was a very fancily clad one. We're gonna have to see that pecker of yours in either case. Hand everything you have on you, scavvie!</em>" +
              ' ',
          );
        } else {
          html(
            '<br><br> One of them, dressed in a black combat suit, speaks out first: <br><br><em>' +
              'Howdy, stranger. This is our castle. If you wanna get outta here without a pole up yer ass, ye better turn around immediately and walk out from this here building, okay? </em>' +
              '<br><br>' +
              " Despite the precarious situation, you let out a sigh of relief when you spot no other than Dakota, hanging from one of the steam pipes inside the room. She looks bruised, but at least she's alive! ",
          );
        }
        text(' ');
        s.pic = 73;
        text(' ');
      } else {
        html(
          ' You emerge from the shadows and walk casually through the opening into the hall where the bandits are. <br>' +
            '<br>' +
            ' They respond professionally and place themselves in a defensive line the moment the notice their trespasser. One of them, a man dressed in a black combat suit, speaks out in a surprisingly calm voice: <br>' +
            '<br><strong>Bandit:</strong> <em>' +
            "Oh. Look guys. We didn’t waste the last o' the vermin in here it seems. What do you want?</em> ",
        );
        s.pic = 73;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 6) {
      text(' ');
      s.pic = 73;
      html(
        ' <strong>You:</strong> <em>' +
          "We can do this the easy way or the hard way. It's up to you guys. You know who I am?</em> ",
      );
      if (s.mcpower >= 12) {
        html('<br><br>');
        el('center', {}, () => {
          el('div', { class: 'green tex18px' }, () => {
            text('Sufficient Power Value (');
            show(s.mcpower, '$mcpower');
            text(')!');
          });
        });
        html(
          '<br><strong>Bandit chief:</strong> <em>' +
            'Eh… Yeah. Sort of. What the hell are you doing here? I thought you ruled in Redhaven?</em><br><br>' +
            '<strong>You:</strong> <em>' +
            "I'm investing down in Stokke Hills now. I've just claimed this area. … Listen. I'm having one of my good days. I'll let you go if you hand over the girl and leave Stokke Hills to me. She's part of a deal I'm striking with one of the local businesses here. No unnecessary bloodshed, no ammo wasted. What do you say?</em>" +
            '<br><br><strong>Bandit:</strong> <em>' +
            "Yeah, yeah. Whatever. We… ehm, didn’t know this was your turf, okay? Take the lassie if you wanna have her. That spicy head wouldn’t bring much up at the Lake City slave auction anyway. BOYS! Let's head out!</em>" +
            ' ',
        );
      }
      text(' ');
      if (s.mcpower <= 11 || s.mcpower === undefined) {
        html('<br><br>');
        el('center', {}, () => {
          el('div', { class: 'red tex18px' }, () => {
            if (s.mcpower === undefined) {
              text('Tier2+ Great House parameters are currently UNDEFINED!');
            } else {
              text('Insufficient Power Value (');
              show(s.mcpower, '$mcpower');
              text('/12)!');
            }
          });
        });
        html(
          '<br><strong>Bandit:</strong> <em>' +
            "Ehm, no? You look like a pansy faced mommy's boy that shouldn’t be where the big boys are. Now… these boys here's gonna teach you a lesson! Get him! </em>" +
            ' ',
        );
        s.amb = true;
        text(' ');
        t.aton = true;
        text(' ');
      }
      text('  ');
    }
    text(' ');
    if (s.adpos === 7) {
      html(
        ' After neutralizing the bandit threat from this area, you immediately start to untie Dakota, who looks at you with an exhausted but grateful smile. <br>' +
          '<br><strong>Dakota:</strong> <em>' +
          'Thank you… Thank you so much… I thought my life was over! We… We have to get back. Is Aimee safe? I… I need to talk to her.</em>' +
          '<br><br>',
      );
      if (t.gengirl !== undefined) {
        text(' ');
        el('strong', {}, () => {
          show(t.gengirl, '_gengirl');
          text(':');
        });
        html(
          ' <em>' +
            "She's alright, sister. No need to worry. We'll take you out. Come. Before this building collapses!</em>" +
            ' ',
        );
      } else {
        html(" <strong>You:</strong> <em>She's alive and well, waiting for you at the store.</em> ");
      }
      html(
        '<br><br><strong>Dakota:</strong> <em>' +
          "Alright. After you. And… And thank you again! I don’t know how I'll be able to repay you.</em><br>" +
          '<br><strong>Journal updated!</strong>',
      );
      s.aimstore[1] += 25;
      html("<br><br> Dakota's <strong>Affection (+25)</strong> toward you has increased! ");
      s.pic = 75;
      text(' ');
      s.quest_aim = 4;
      text(' ');
      addmins(12);
      s.daycount += 2;
      text(' ');
    }
    text(' ');
    if (s.adpos === 8) {
      html(
        " A startled Aimee jumps up from a nearby table the moment you step inside the store together with Dakota. Without words, she crashes into her little sister and gives her a long, warm hug. Both girls' eyes fill up with tears as Aimee pats Dakota like she's a little baby. <br>" +
          '<br><strong>Aimee:</strong> <em>' +
          "Thank the Moons. You're back. My lovely Dakota. I thought I'd lost you.</em><br><br><strong>" +
          'Dakota:</strong> ',
      );
      el('em', {}, () => {
        text(
          "Nah. You can't get rid of me so easily (faint sobbing). And you know, we just happen to have a great protector on our side. Mr. ",
        );
        show(s.pcLastName, '$pcLastName');
        text(" here showed those bandits who's in charge. He was brilliant. You should've seen it!");
      });
      html('<br><br><strong>Aimee:</strong> ');
      el('em', {}, () => {
        text("I'm sure it was fantastic. Wow. Thank you, thank you, thank you Mr. ");
        show(s.pcLastName, '$pcLastName');
        text('. I don’t know how to repay you!');
      });
      html('<br><br><strong>Dakota:</strong> ');
      el('em', {}, () => {
        text('Hey, ');
        show(s.pcFirstName, '$pcFirstName');
        text(
          "! I'm turning 18 in about a week. And I really, really want you to come to my birthday party. There will be some friends there. And good food. We'll have lots of fun. You're welcome if you have time!",
        );
      });
      html('<br><br><strong>Journal updated!</strong><br><br><br>');
      t.credgain = 100;
      include('MissionComp');
      s.pic = 76;
      s.dakbirth = 6;
      s.quest_aim = 5;
      s.aimstore[0] += 10;
      html("<br><br> Aimee's <strong>Affection (+10)</strong> toward you has increased! ");
    }
    text(' ');
    if (s.adpos === 9) {
      html(' <strong>You:</strong> ');
      el('em', {}, () => {
        html(
          "Yeah. We'll see about that. I might be able to make it. Speaking of payment… (Smiles) Since I practically own this store, I can't ask for any monetary compensation. I'm fine with that. Unfortunately, bullets cost. My boots get worn by walking through desolated factories. Yeah. Wear and tear. <br>" +
            '<br>' +
            " You two have something to offer, however. I guess you know what I mean. Two young sisters in their prime. I'm a ",
        );
        if (s.masterage >= 40) {
          text('mature man that seeks anything that could rejuvenate himself (laughter).');
        } else {
          text('man in… my prime as well (smile).');
        }
        text(' Compensation… In the flesh… Is not too much to ask. Don’t you agree? ');
      });
      html(
        "<br><br><strong>Dakota:</strong> <em>Aimee? What's he asking for?</em><br><br><strong>" + 'Aimee:</strong> ',
      );
      el('em', {}, () => {
        text(
          "Ehm. Probably salted pork. Dakota. Go upstairs and put on some decent clothes, okay? I'm gonna talk to Mr. ",
        );
        show(s.pcLastName, '$pcLastName');
        text(' here.');
      });
      html(
        '<br><br>' +
          " After Dakota disappears up to her room, Aimee takes you out to the vendor area, with a glare that's lost all signs of gratitude. <br>" +
          '<br><strong>Aimee:</strong> ',
      );
      el('em', {}, () => {
        html(
          "Hey. You're not touching Dakota, okay? Is that understood? Haha. I knew it. You're just like the all the other men. What can I do? Alright. I'll give myself to you, if that is what you want as payment for bringing Dakota back. I know I'm in no position to argue. <br>" +
            "<br> I'll be ready in a day or so. I need to… Make sure Dakota is okay. See you later, Mr. ",
        );
        show(s.pcLastName, '$pcLastName');
        text('.');
      });
      html(
        '<br><br>' +
          " Aimee disappears behind a curtain leading in to the store's private chambers, leaving you alone to ponder over what you've just said to her.  ",
      );
      s.aimsex = 1;
      text(' ');
      if (t.gengirl !== undefined) {
        html('<br><br>');
        el('strong', {}, () => {
          show(t.gengirl, '_gengirl');
          text(':');
        });
        html(" <em>You sure know what you want, Sir. At least you're being honest.</em> ");
      }
      text(' ');
      if (t.anselhere === true) {
        html(
          '<br><br><strong>Ansel:</strong> <em>' +
            'Give me five, brother! You rule. Screwing those two girls while watching them cuddle together would be a dream coming true.</em>' +
            ' ',
        );
      }
      text(' ');
      if (t.aydenhere === true) {
        html('<br><br><strong>Ayden:</strong> ');
        el('em', {}, () => {
          text('That was… Heroic. Wow, ');
          show(s.pcFirstName, '$pcFirstName');
          text('. You amaze me sometimes.');
        });
        html("<br><br> Ayden's <strong>Affection (-4)</strong> toward you has decreased! ");
        s.npc.av27.masterlove -= 4;
        text(' ');
      }
      html("<br><br> Aimee's <strong>Affection (-10)</strong> toward you has decreased! ");
      s.aimstore[0] -= 10;
      text(' ');
      s.aimdemand = 1;
      text(' ');
    }
    text(' ');
    if (s.adpos === 11) {
      html(
        ' After Dakota scurries away to her room, eager to wash away the filth from being tied up inside a dirty, old factory plant, you move the conversation over to a more practical nature. <br>' +
          '<br><strong>You:</strong> <em>' +
          "About… compensation. There're no strings attached but some form of monetary infusion into my coffers would be nice. Bullets cost. My armor needs repairs. Soo…</em>" +
          '<br><br><strong>Aimee:</strong> <em>' +
          "Ehh. Well, you practically own this store but of course, I could empty our personal savings. There are some dollars there. How stupid of me. I should've offered you that from the beginning. Hold on.</em>" +
          '<br><br> Aimee returns with a large bag of silver coins, which she hands over to you. <br><br>' +
          '<strong>Aimee:</strong> <em>' +
          "Here you go. And thanks again, Sir (smile). If there's anything else I can do, you know where to find me.</em>",
      );
      t.rangold = random(750, 1200);
      html('<br><br>');
      el('strong', {}, () => {
        show(t.rangold, '_rangold');
        text(' dollars added to Inventory!');
      });
      text(' ');
      if (t.gengirl !== undefined && s.cash >= 250000) {
        html('<br><br>');
        el('strong', {}, () => {
          show(t.gengirl, '_gengirl');
          text(':');
        });
        html(
          ' <em>' +
            "(Whisper) Haha. And we… Ehm, you… already own more than a quarter of a million dollars. Now I know why you're so rich, Sir.</em>" +
            ' ',
        );
      }
      text(' ');
      s.cash += t.rangold;
      text(' ');
    }
    text(' ');
    if (s.adpos === 10) {
      html(
        ' <strong>You:</strong> <em>' +
          "Oh, I'll think about that. Sounds great, though! I might be able to make it, Dakota. <br><br>" +
          " Anyway. I wish you both the best. You're almost like family to me. I'm gonna make sure no one bothers you again. </em>" +
          '<br><br><strong>Aimee:</strong> <em>' +
          'Thank you again, Sir. If… If you ever want something… You know where to find me, okay?</em> ',
      );
      s.aimsex = 1;
      text(' ');
    }
    text(' ');
    if (s.adpos === 12) {
      html(
        " Left for dead, moving in and out of consciousness, you're able to see how Dakota's carried off to her new life as a slave. You know that the young girl's fate will also destroy Aimee emotionally and render her store useless. <br>" +
          "<br><strong>Location (Aimee's Goods)</strong> has been removed! <br><br><strong>" +
          'Ikaanos (Prosperity):</strong><div class="red"> -1</div>',
      );
      s.quest_aim = 99;
      s.ikapro -= 1;
    }
    text(' ');
  }
  text(' ');
  if (s.scaving === 56) {
    text(' ');
    if (s.adpos === 0) {
      text(' ');
      delete s.dakbirth;
      text(' ');
      s.quest_aim = 7;
      text(' ');
      s.pic = 77;
      html(
        " Dakota's birthday celebration is a humble gathering of close friends – the neighbor kid Fyodor, dressed in an impressive $100 kakka-vest, and the more down-to-earth Max, whose parents are two solid members of the Stokke Hills' community, running a newly opened gun factory just north of Aimee's Goods. <br>" +
          "<br> There's also Aimee herself, who obviously has no intention of participating in the party. <br>" +
          '<br>',
      );
      if (s.aimdemand >= 1) {
        text('Aimee gives you a cold look, like a mother tiger guarding her cub, before speaking: ');
      } else {
        text('Aimee gives you a warm smile before saying out loud:');
      }
      html(
        '<br><br><em>' +
          "Alright, kids. I got a store to run. It doesn’t factor in birthdays, I'm afraid. I'll be out in the main hall if you need me. Enjoy!</em>" +
          "<br><br><strong>Dakota:</strong> <em>Yeah. We'll manage! Now, please, go!</em> ",
      );
      if (s.credit >= 10000 || s.arenascore >= 60) {
        html(
          '<br><br>' +
            " Fyodor, who gets the honor of becoming your bench buddy, gives you a nobleman's welcome, obviously already familiar with who you are. <br>" +
            '<br><strong>Fyodor:</strong> <em>' +
            'An honor, Sir. The warlord of Redh… Ehm, if you want to be called that? (Nervous smile) In either case – your reputation certainly precedes you. Please, sit. Let me pour your some Marston Avenue Ale. Or do you prefer a frothy bottle of Sundsvall instead? Never mind. Have both!</em>' +
            ' ',
        );
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === -2) {
      html(
        ' You present Dakota with a lavish present – golden earrings, a silver bracelet and a necklace crafted by a master jeweler from Hamilton Square. <br>' +
          '<br><strong>You:</strong> <em>' +
          "This is for you, sweetheart. You're a big girl now. You should dress accordingly!</em><br><br>" +
          '<strong>Dakota:</strong> <em>' +
          "Wow! I don't know what to say! I'll look like a princess from the Mastersphere wearing these. And they're a good insurance on rainy days. Haha. Just kidding. I'll never sell them. Thanks!</em>" +
          "<br><br> Dakota's <strong>Affection (+7)</strong> toward you has increased! ",
      );
      s.aimstore[1] += 7;
      text(' ');
      s.action10 = true;
      text(' ');
      s.cash -= 1000;
      text(' ');
    }
    text(' ');
    if (s.adpos === -1) {
      html(
        " You give Dakota a nice birthday present – some fancy underwear, a brass ring with your household's crest on it and a practical pouch for her leather armor. <br>" +
          '<br><strong>Dakota:</strong> ',
      );
      el('em', {}, () => {
        text("Oh. Thanks! Wait, does this mean I'm Mrs. ");
        show(s.pcLastName, '$pcLastName');
        text(' now? Haha. Hold your horses, Sir. No. Just kidding. ');
        if (s.masterage >= 40) {
          text("You're old enough to be my father.");
        }
      });
      html("<br><br> Dakota's <strong>Affection (+2)</strong> toward you has increased! ");
      s.aimstore[1] += 2;
      text(' ');
      s.action10 = true;
      text(' ');
      s.cash -= 150;
      text(' ');
    }
    text(' ');
    if (s.adpos === 1) {
      text(' ');
      s.pic = 78;
      html(
        " You decide to socialize with Dakota, asking about her past, future plans and her relationship with Aimee and the people of Stokke Hills. There's one thing in particular that catches your interest: <br>" +
          '<br><strong>Dakota:</strong> <em>' +
          "I dunno if you've heard the rumor but some people around here say that I'm actually not related to my sister Aimee. Our… Well, yeah, OUR parents were redheads and Aimee's a copy of our mother. I'm a natural dark brunette without the fair, Scandi skin Aimee has. People say I was adopted as a baby. That our parents found me on the streets when I was just a few months old. <br>" +
          '<br>' +
          " I don’t believe it but if it's true it doesn’t change the fact that Aimee is my real sister. Not one bit. <br>" +
          "<br> Okay, guys! Cheers! This party's gonna be great! Have some more sourdough.</em><br><br>" +
          " Dakota's <strong>Affection (+5)</strong> toward you has increased! ",
      );
      s.aimstore[1] += 5;
      text(' ');
    }
    text(' ');
    if (s.adpos === 2) {
      text(' ');
      s.pic = 79;
      html(
        " You spend some time talking to Max and Fyodor, hoping to extract useful information about  Stokke Hills – and there's no question you've struck the motherload when it comes to inside information: <br>" +
          '<br><strong>Fyodor:</strong> <em>' +
          "Stokke Hills? Yeah. We're both born and rais'd here. Max is Mr. Belial's son, churning gunpowder all day. I'm Fyodor Volkov, my dad's Dimitri Volkov, if you've heard o' him? He's Stokke Hills most successful scrapper, yes Sir. <br>" +
          '<br>' +
          " I know every part of this district. It's in fact two districts, one underneath and one above ground. The belows is getting filled with water quickly but raiders still use it to store slaves and loot from Redhaven and Westside. My dad uses this trick, dressin' like a beggar with clothes and rashes all over his face. Raiders leave him alone so he can scurry and hurry all over the place, pickin' up nicks and knacks at his own leisure.   </em>" +
          '<br><br> The other boy, Max, adds a more technical flair to the conversation: <br><br><strong>' +
          'Max:</strong> <em>' +
          "Well, Sir, my dad's all up for arming the good citizens of Stokke Hills. Thank you for everything you've done down here so far. Much appreciated. We're about 250 wholesome people, with at least 100 grown men ready to take up the sword, should it be required. <br>" +
          '<br>' +
          " Dad's helping the mayor build a pistoleer squad first, though, with 20 or 30 armed men, backed up by approximately 70 swordsmen and spearmen. They'll be able to take back Stokke Hills fortress and cleanse the Assembly Plant from bandits. That's what needs to be done to make this place as fancy as Redhaven. </em>" +
          ' ',
      );
    }
    text(' ');
    if (s.adpos === 3) {
      text(' ');
      s.pic = 78;
      html(
        " <strong>You:</strong> <em>That's okay. Just trying to help out (awkward smile).</em><br><br>" +
          '<strong>Dakota:</strong> <em>' +
          "And you've helped so much already, Sir. To be honest, I've never been with a man before and even if I'm 18, I don’t feel ready to have sex just yet. </em>" +
          ' ',
      );
    }
    text(' ');
    if (s.adpos === 4) {
      text(' ');
      s.pic = 80;
      text(' ');
      include('DiceRolls');
      text(' ');
      s.chance = s.mastercharm;
      text(' ');
      s.chance += 15;
      text(' ');
      s.chance -= s.skillroll;
      text(' ');
      t.charm = true;
      text(' ');
      if (s.aimstore[2] >= 2) {
        s.chance += 20;
      }
      text(' ');
      if (s.aimstore[3] >= 2) {
        s.chance += 20;
      }
      text(' ');
      if (s.aimstore[4] >= 3) {
        s.chance += 20;
      }
      html(' <strong>You:</strong> ');
      el('em', {}, () => {
        text(
          "Hey, Dakota. This is really nice and all but… Ehm. What if you and I continue this party upstairs? Alone. I've noticed how you've been looking at me. Come on! Tell me the truth! ",
        );
        if (s.masterage >= 40) {
          text(
            "I know I'm more than twice your age but that shouldn’t stop this pretty young woman here from enjoying herself.",
          );
        }
        text(
          " These nerds the wrool cat's pulled in are funny and everything but they can't offer you what I know you really want as a birthday present.",
        );
        if (s.chance >= 1) {
          text(
            ' And ehm, walking around this party without panties is also an invitation a man of my experience may have taken notice of (smile). ',
          );
        }
      });
      html('<br><br>');
      if (s.chance >= 1) {
        text(' ');
        s.daksex = 1;
        text(' ');
        include('Success');
        html(
          '<br><br>' +
            ' Dakota blushes and looks away. Her mouth twitches between awkwardness and happiness when she finally responds: <br>' +
            '<br><em>' +
            "Ehm. Haha. Wow. I… I… don’t know what to say. I must admit that it's something special about you. Not only have you saved me. TWICE! You're also a very nice guy.<br>" +
            '<br>' +
            " (Whisper) I don’t know how to tell you this but I've never been with a man before. You… You seem like a solid first choice. And I feel it's long overdue for me. BUT DON’T tell Aimee about this, okay? She'll get really pissed if she knew you're screwing me.</em>" +
            ' ',
        );
      } else {
        text(' ');
        include('Fail');
        html(
          '<br><br>' +
            " Dakota's mouth is twitching between awkward rejection and laughter when she responds, after a short moment of silence: <br>" +
            '<br>',
        );
        el('em', {}, () => {
          text("I think I'll pass. Okay? No hard feelings. You're a great guy and all but it would just feel odd. ");
          if (s.masterage >= 40) {
            text(
              "And you're right about one thing. You're really old. You could be my father. I want my first guy to be at least somewhat my age, okay?",
            );
          }
        });
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 5) {
      text(' ');
      s.pic = 81;
      html(
        ' While Fyodor and Max are occupying themselves with a game of juggernaut, you and Dakota sneak up to her bedroom, which lies just above the dinner hall downstairs. <br>' +
          '<br> While nervously taking her clothes off, Dakota whispers: <br><br><em>' +
          'We have to be really quiet now, okay? No one finds out about this.</em><br><br>',
      );
      if (s.cock >= 3) {
        text(
          "Dakota gazes fearfully at your huge manhood as it slithers out from your underwear, looking like a fat Irendorian eel hanging from a fisherman's rod.",
        );
      } else {
        text(
          "Dakota's nervousness increases as you join her nudity, with a manhood that slowly rises like a raanic cobra, looking as it's about to attack an unfortunate kitten.",
        );
      }
      html(
        ' After a moment of silence, Dakota says with a raspy voice that tries hard to maintain the air of confidence surrounding her character: <br>' +
          '<br><em>' +
          "This is my bed. Of course, you knew that. Okay… Ehm. I'll let you take the lead on this. That's what men should do, right? Moons… I'm so… I dunno. This feels so exciting. Like a new adventure.</em>" +
          ' ',
      );
    }
    text(' ');
    if (s.adpos === 6) {
      text(' ');
      s.pic = 82;
      html(
        ' <strong>You:</strong> <em>' +
          "Alright. You wanna do this quietly? Then, I'm gonna need full access to your body. Go down on all fours, over the bed, and spread your butt-cheeks really wide for me.</em>" +
          '<br><br>' +
          ' Dakota does as you say, although hesitantly, with a noticeable tremor running through her body. <br>' +
          '<br><strong>Dakota:</strong> <em>(Frown) This feels really awkward. Okay, wh… OOOW!!</em><br><br>' +
          ' After lubricating your hardon with a handful of spit, you press your ',
      );
      if (s.cock >= 3) {
        text('massive');
      }
      html(
        " thing through Dakota's virgin pussy lips, slowly but firmly, until the entire thing rests inside her. <br>" +
          '<br><strong>Dakota:</strong> <em>' +
          "(Whimpering) Oh my God… It's so… big… My body won't stop shaking. This feels so… strange. Please, please be careful now, okay?</em>" +
          '<br><br>' +
          " The experience of drilling a virgin teenager's pussy on her own birthday, with just a couple of floorboards separating you from the actual party going on downstairs, is nothing you can describe with words. Feeling her trembling body reacting to your thrusts, while plowing through a tightness that shouldn’t be legal, is enough to pull you into a state of divine euphoria. ",
      );
      s.mctakevirgin += 1;
      html(
        '<br><br>' +
          " All those feelings, salted with Dakota's muffled cries and moans, bring your ecstasy to a halt way too early. ",
      );
    }
    text(' ');
    if (s.adpos === 7) {
      text(' ');
      s.pic = 83;
      text(' ');
      s.cumbuild = 0;
      text(' ');
      s.hascummed = true;
      text(' ');
      addmins(30);
      text(' ');
      s.daycount += 5;
      text(' ');
      s.mctakevirgin += 1;
      html(
        " You pull out from Dakota's pussy just in time to drop your load over her bedsheets instead of inside her womb – fearing that you might impregnate her if doing so.  <br>" +
          '<br>' +
          ' She doesn’t care about the sloppiness as she falls onto her belly, smearing your jizm all over her lower body as she squirms from side to side. After soaking in a wave of new experiences for a couple of minutes, Dakota sits up and leans her head against the large body of her new sexual instructor. There\'s a shimmer of "adulthood" in her eyes now that she\'s lost her virginity, which probably couldn’t have happened in a better way than this. <br>' +
          '<br><strong>Dakota:</strong> ',
      );
      el('em', {}, () => {
        text('Mr. ');
        show(s.pcLastName, '$pcLastName');
        text(
          '… That was… Magic. I feel so… Used and… Satisfied. I dunno what to call it. Wow. This is like when I tried alcohol for the first time. But ten times better!',
        );
      });
      html("<br><br> Dakota's <strong>Affection (+3)</strong> toward you has increased! ");
      if (s.fuckskill >= 60) {
        html(
          '<br><br><strong><em>' +
            "Your impressive Copulation skill has increased Dakota's Affection toward you with an additional five points!</em>" +
            '</strong> ',
        );
        s.aimstore[1] += 5;
        text(' ');
      }
      text(' ');
      s.aimstore[1] += 3;
      text(' ');
    }
    text(' ');
    if (s.adpos === 8) {
      html(
        ' <strong>You:</strong> <em>' +
          "So… Wanna do this again sometime? People say a girl isn't really \"ready\" until she's had sex a thousand times. And there's much more than just normal sex we could explore.</em>" +
          '<br><br><strong>Dakota:</strong> <em>' +
          "Ehm. Yeah. Like… Some girls put a man's thing in their mouth. Oral sex? We could try that. Another day though. I... ehm, should head back downstairs. And join that juggernaut session. Haha… It feels as if I've just been juggernaughted.</em>" +
          '<br><br><strong>You:</strong> <em>' +
          "Haha. You're funny, especially for being so young. Anyway, Dakota. I believe I'm done here. I have some stuff to take care of back home. See you soon, though.</em>" +
          '<br><br><strong>Dakota:</strong> <em>Yeah, come back any time!</em> ',
      );
    }
    text(' ');
    if (s.adpos === 9) {
      html(
        ' <strong>You:</strong> <em>' +
          "Thanks for this. It was great, Dakota. I've really enjoyed myself and it was an honor taking your virginity like this.</em>" +
          '<br><br><strong>Dakota:</strong> <em>' +
          'Yeah. Best present ever. Sure beats the polished dagger Max bought me. Now that daggers are on the topic.</em>' +
          '<br><br><strong>You:</strong> <em>' +
          "Haha. You're funny, especially for being so young. Anyway, Dakota. I believe I'm done here. I have some stuff to take care of back home.</em>" +
          '<br><br><strong>Dakota:</strong> ',
      );
      el('em', {}, () => {
        text('Hey, wait, Mr. ');
        show(s.pcLastName, '$pcLastName');
        text(
          ". I… I really wanna do this again sometime. Maybe try something else? Maybe not screwing in my room. Aimee will most certainly find out. We could… try that thing that's so popular among kids. Oral sex? A girl takes a boy's dick in her mouth? I'd really like to learn how to do that.",
        );
      });
      html(
        '<br><br><strong>You:</strong> <em>' +
          "Haha. You sound so eager, Dakota. Sure, why not. I could help you with that too (smile). I'll stop by another day! I promise.</em>" +
          ' ',
      );
    }
    text(' ');
  }
  text(' ');
  if (s.scaving === 57) {
    text(' ');
    if (s.wopos === 3 || s.wopos === 60 || s.wopos === 92 || s.wopos === 105) {
      t.okpro = true;
    }
    text(' ');
    s.action7b = false;
    text(' ');
    include('GirlCheck');
    el('div', { class: 'row' }, () => {
      el('div', { class: 'resholderbig2 ulsmall' }, () => {
        html('<center><strong>- SLOT I -</strong></center><div class="tex5px padd10side"><hr></div>');
        if (s.taken.slot1.state === 1) {
          el('div', { class: 'padd30left' }, () => {
            html('<strong>Frame:</strong> ');
            if (s.taken.slot1.body === 1) {
              text('Very petite');
            }
            text(' ');
            if (s.taken.slot1.body === 2) {
              text('Petite');
            }
            if (s.taken.slot1.body === 3) {
              text('Normal');
            }
            if (s.taken.slot1.body === 4) {
              text('Busty');
            }
            if (s.taken.slot1.body === 5) {
              text('Plump');
            }
            text('  ');
            if (s.taken.slot1.body >= 6) {
              text('Masculine');
            }
            html('<br><strong>Age:</strong> ');
            if (s.taken.slot1.age <= 18) {
              text('Young');
            } else {
              text('Adult');
            }
            html('<br><strong>Sex:</strong> ');
            if (s.taken.slot1.body >= 6) {
              text('Male');
            } else {
              text('Female');
            }
          });
          if (t.okpro === true) {
            link('Process', 'SlaveHall', () => {
              s.event = 4;
              s.action = 3;
              s.action1 = true;
              s.takeslot = 1;
            });
          } else {
          }
          text(' ');
        } else {
          html('<div class="opac center"> <br> UNOCCUPIED </div>');
        }
      });
      el('div', { class: 'resholderbig2 ulsmall' }, () => {
        html('<center><strong>- SLOT II -</strong></center><div class="tex5px padd10side"><hr></div>');
        if (s.taken.slot2.state === 1) {
          el('div', { class: 'padd30left' }, () => {
            html('<strong>Frame:</strong> ');
            if (s.taken.slot2.body === 1) {
              text('Very petite');
            }
            text(' ');
            if (s.taken.slot2.body === 2) {
              text('Petite');
            }
            if (s.taken.slot2.body === 3) {
              text('Normal');
            }
            if (s.taken.slot2.body === 4) {
              text('Busty');
            }
            if (s.taken.slot2.body === 5) {
              text('Plump');
            }
            text('  ');
            if (s.taken.slot2.body >= 6) {
              text('Masculine');
            }
            html('<br><strong>Age:</strong> ');
            show(s.taken.slot2.age, '$taken.slot2.age');
            html('<br><strong>Sex:</strong> ');
            if (s.taken.slot2.body >= 6) {
              text('Male');
            } else {
              text('Female');
            }
          });
          if (t.okpro === true) {
            link('Process', 'SlaveHall', () => {
              s.event = 4;
              s.action = 3;
              s.action1 = true;
              s.takeslot = 2;
            });
            text(' ');
          }
          text(' ');
        } else {
          html('<div class="opac center"> <br> UNOCCUPIED </div>');
        }
      });
      el('div', { class: 'resholderbig2 ulsmall' }, () => {
        html('<center><strong>- SLOT III -</strong></center><div class="tex5px padd10side"><hr></div>');
        if (s.taken.slot3.state === 1) {
          el('div', { class: 'padd30left' }, () => {
            html('<strong>Frame:</strong> ');
            if (s.taken.slot3.body === 1) {
              text('Very petite');
            }
            text(' ');
            if (s.taken.slot3.body === 2) {
              text('Petite');
            }
            if (s.taken.slot3.body === 3) {
              text('Normal');
            }
            if (s.taken.slot3.body === 4) {
              text('Busty');
            }
            if (s.taken.slot3.body === 5) {
              text('Plump');
            }
            text('  ');
            if (s.taken.slot3.body >= 6) {
              text('Masculine');
            }
            html('<br><strong>Age:</strong> ');
            show(s.taken.slot3.age, '$taken.slot3.age');
            html('<br><strong>Sex:</strong> ');
            if (s.taken.slot3.body >= 6) {
              text('Male');
            } else {
              text('Female');
            }
          });
          if (t.okpro === true) {
            link('Process', 'SlaveHall', () => {
              s.event = 4;
              s.action = 3;
              s.action1 = true;
              s.takeslot = 3;
            });
            text(' ');
          }
          text(' ');
        } else {
          html('<div class="opac center"> <br> UNOCCUPIED </div>');
        }
      });
    });
    html('<br>');
    el('div', { class: 'row' }, () => {
      el('div', { class: 'resholderbig2 ulsmall' }, () => {
        html('<center><strong>- SLOT IV -</strong></center><div class="tex5px padd10side"><hr></div>');
        if (s.taken.slot4.state === 1) {
          el('div', { class: 'padd30left' }, () => {
            html('<strong>Frame:</strong> ');
            if (s.taken.slot4.body === 1) {
              text('Very petite');
            }
            text(' ');
            if (s.taken.slot4.body === 2) {
              text('Petite');
            }
            if (s.taken.slot4.body === 3) {
              text('Normal');
            }
            if (s.taken.slot4.body === 4) {
              text('Busty');
            }
            if (s.taken.slot4.body === 5) {
              text('Plump');
            }
            text('  ');
            if (s.taken.slot4.body >= 6) {
              text('Masculine');
            }
            html('<br><strong>Age:</strong> ');
            show(s.taken.slot4.age, '$taken.slot4.age');
            html('<br><strong>Sex:</strong> ');
            if (s.taken.slot4.body >= 6) {
              text('Male');
            } else {
              text('Female');
            }
          });
          if (t.okpro === true) {
            link('Process', 'SlaveHall', () => {
              s.event = 4;
              s.action = 3;
              s.action1 = true;
              s.takeslot = 4;
            });
            text(' ');
          }
          text(' ');
        } else {
          html('<div class="opac center"> <br> UNOCCUPIED </div>');
        }
      });
      el('div', { class: 'resholderbig2 ulsmall' }, () => {
        html('<center><strong>- SLOT V -</strong></center><div class="tex5px padd10side"><hr></div>');
        if (s.taken.slot5.state === 1) {
          el('div', { class: 'padd30left' }, () => {
            html('<strong>Frame:</strong> ');
            if (s.taken.slot5.body === 1) {
              text('Very petite');
            }
            text(' ');
            if (s.taken.slot5.body === 2) {
              text('Petite');
            }
            if (s.taken.slot5.body === 3) {
              text('Normal');
            }
            if (s.taken.slot5.body === 4) {
              text('Busty');
            }
            if (s.taken.slot5.body === 5) {
              text('Plump');
            }
            text('  ');
            if (s.taken.slot5.body >= 6) {
              text('Masculine');
            }
            html('<br><strong>Age:</strong> ');
            show(s.taken.slot5.age, '$taken.slot5.age');
            html('<br><strong>Sex:</strong> ');
            if (s.taken.slot5.body >= 6) {
              text('Male');
            } else {
              text('Female');
            }
          });
          if (t.okpro === true) {
            link('Process', 'SlaveHall', () => {
              s.event = 4;
              s.action = 3;
              s.action1 = true;
              s.takeslot = 5;
            });
            text(' ');
          }
          text(' ');
        } else {
          html('<div class="opac center"> <br> UNOCCUPIED </div>');
        }
      });
      el('div', { class: 'resholderbig2 ulsmall' }, () => {
        html('<center><strong>SLOT VI</strong></center><div class="tex5px padd10side"><hr></div>');
        if (s.taken.slot6.state === 1) {
          el('div', { class: 'padd30left' }, () => {
            html('<strong>Frame:</strong> ');
            if (s.taken.slot6.body === 1) {
              text('Very petite');
            }
            text(' ');
            if (s.taken.slot6.body === 2) {
              text('Petite');
            }
            if (s.taken.slot6.body === 3) {
              text('Normal');
            }
            if (s.taken.slot6.body === 4) {
              text('Busty');
            }
            if (s.taken.slot6.body === 5) {
              text('Plump');
            }
            text('  ');
            if (s.taken.slot6.body >= 6) {
              text('Masculine');
            }
            html('<br><strong>Age:</strong> ');
            show(s.taken.slot6.age, '$taken.slot6.age');
            html('<br><strong>Sex:</strong> ');
            if (s.taken.slot6.body >= 6) {
              text('Male');
            } else {
              text('Female');
            }
          });
          if (t.okpro === true) {
            link('Process', 'SlaveHall', () => {
              s.event = 4;
              s.action = 3;
              s.action1 = true;
              s.takeslot = 6;
            });
            text(' ');
          }
          text(' ');
        } else {
          html('<div class="opac center"> <br> UNOCCUPIED </div>');
        }
      });
    });
  }
  text(' ');
  if (s.scaving === 58) {
    html(
      '<div class="tex6px"><br></div>' +
        " You enter the great bastion of House Cyker. This magnificent structure, originally built as a tribute to a Hindu god over three centuries ago, houses most of the administration and governing bodies of one of Raana's greatest powers – rivaling even the republic in economic influence. <br>" +
        '<br>' +
        ' There are at least three levels underneath the main hall, rumored to contain not only stacks of gold but also laboratories, exclusive pleasure establishments and the remnants of the last durasteel processing machine that broke down right after The Severance.  ',
    );
    s.crowd = true;
    text(' ');
  }
  text(' ');
  if (s.scaving === 59) {
    text(' ');
    t.ran = random(1, 5);
    text(' ');
    if (s.wopos === 3) {
      html(
        " You're stopped by one of the many highwaymen groups roaming the streets leading into Westside from Redhaven. <br>" +
          '<br>' +
          ' They look like a tough crew – three guys clad in heavy leather armor, with assault rifles hanging from their sides. <br>' +
          '<br><strong>Captain:</strong> ',
      );
      el('em', {}, () => {
        text(' ');
        if (s.faction.bandit.standing >= 20) {
          text(' Oh, Mr. ');
          show(s.pcLastName, '$pcLastName');
          text('. What an honor (ironic smile). You may pass. This time.  ');
          t.pass = true;
          text(' ');
        } else {
          text(' ');
          if (t.ran === 1) {
            text("Hey, city boy. There's a fee passin' through here.");
          }
          text(' ');
          if (t.ran === 2) {
            text("Hey, fuck-face. Pay the highwaymen toll or you can't pass.");
          }
          text(' ');
          if (t.ran === 3) {
            text('Hey, asshole. These parts belong to us. Pay the toll or take the hike through Marston Swamps!');
          }
          text(' ');
          if (t.ran === 4) {
            text(
              'If yer gonna pass through my neighborhood, you gotta pay the toll. I can see you got more than enough to spare.',
            );
          }
          text(' ');
          if (t.ran === 5) {
            text("There's a fee passin' through these hoods, asshole. Pay up!");
          }
          text(' ');
        }
        text(' ');
      });
      text(' ');
    }
    text(' ');
    if (s.wopos === 10) {
      html(' A group of heavily armed thugs stop you as you start walking toward Marston Avenue. <br><br>');
      if (s.faction.bandit.standing >= 20) {
        html(' <strong>Master thug:</strong> ');
        el('em', {}, () => {
          text('Oh, Mr. ');
          show(s.pcLastName, '$pcLastName');
          text(". The weapon's dabbler. You may pass.");
        });
        text(' ');
        t.pass = true;
        text(' ');
      } else {
        html(' <strong>Master thug:</strong>');
        el('em', {}, () => {
          text(' ');
          if (t.ran === 1) {
            text("Welcome to CBR's territory. It's a toll passin' through here.");
          }
          text(' ');
          if (t.ran === 2) {
            text('Hey, Sir. Yeah, you, ');
            if (s.aca >= 90) {
              text('egghead');
            } else {
              text('asshole');
            }
            text(". Pay up! It's a toll here.");
          }
          text(' ');
          if (t.ran === 3) {
            text("STOP! Pay the toll or I'll fucking blast your brains out!");
          }
          text(' ');
          if (t.ran === 4) {
            text("Hey, asshole. Pay up. It's a toll passin' through here.");
          }
          text(' ');
          if (t.ran === 5) {
            text('Gotta pay the toll, man. ');
            if (t.lovhere === true) {
              text('Or maybe that cute little Scandi girl you got there could pay the fee with her mouth (laughter)!');
            }
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.wopos === 59) {
      html(
        " A group of heavily armed tribal warriors stop you as you're trying to exit the swamps out toward Marston Avenue. <br>" +
          '<br>',
      );
      if (s.faction.bandit.standing >= 20) {
        html(
          ' <strong>Raider chief:</strong><em> </em>' +
            'I believe I know you. Thanks for the rifles, haha. You may pass.',
        );
        el('em', {}, () => {
          text(' ');
          t.pass = true;
          text(' ');
        });
      } else {
        html(' <strong>Raider chief:</strong>');
        el('em', {}, () => {
          text(' ');
          if (t.ran === 1) {
            text("There's a toll passing over to the city. Pay up, scum.");
          }
          text(' ');
          if (t.ran === 2) {
            text("Ye want out o' the swamps? Ye better pay up, skunk.");
          }
          text(' ');
          if (t.ran === 3) {
            text('Hey skunk. Don’t look so smug. Pay or face the consequences.');
          }
          text(' ');
          if (t.ran >= 4) {
            text("Hey, soddie. Pay. There's a toll passin' through here.");
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.scaving === 60) {
    text(' ');
    if (s.adpos === 0) {
      text(' ');
      s.pic = 87;
      html(
        " You're standing outside an overgrown pre-severance concrete building that looks like an old pumping station or bunker.  <br>" +
          "<br> There's a large passageway leading directly into the first floor.  ",
      );
      if (s.swampsay1 === 1 && t.genmerc !== undefined) {
        html('<br><br>');
        el('strong', {}, () => {
          show(t.genmerc, '_genmerc');
          text(':');
        });
        html(" <em>Looks like squatter's heaven. We should be careful. There could be more of em' inside.</em> ");
      }
      text(' ');
      delete s.swampsay1;
      text(' ');
    }
    text(' ');
    if (s.adpos === 1) {
      text(' ');
      s.pic = 88;
      text(' ');
      s.dooropen2 = true;
      html(
        " You're standing inside a large hallway covered in debris. Invasive twines of rembar plants and fast-growing dungah moss are working slowly but meticulously to disintegrate this building – a task they'll probably have completed in another two or three centuries. <br>" +
          '<br>' +
          " There's a thick vault in front of you that leads into another part of the building. To the right, you spot an open door revealing some sort of control room. ",
      );
    }
    text(' ');
    if (s.adpos === 2) {
      text(' ');
      s.pic = 89;
      text(" You're standing inside an old control room");
      if (s.quest_bro <= 10) {
        text(', the air still thick with smoke from a recently abandoned raider campfire');
      }
      html(
        '. <br><br>' +
          " You don't need to be an engineer to recognize what this place once was. The rusted machinery, corroded pipes and faded control panels all point to the same conclusion: this was one of the pumping stations used to drain the swamplands of Marston Hills nearly three centuries ago. <br>" +
          '<br>' +
          ' Though time has taken its toll, enough of the facility remains intact to hint at the scale of the undertaking. Before The Severance, these machines helped transform a vast stretch of marshland into habitable territory, a land now partly reclaimed by nature. <br>' +
          '<br>',
      );
      if (t.dunhamhere === true && s.quest_bro <= 10) {
        text(' ');
        t.ran = random(1, 5);
        html(' <strong>Miss Dunham:</strong> ');
        el('em', {}, () => {
          text(' ');
          if (t.ran === 1) {
            text('I think I heard something.');
          }
          text(' ');
          if (t.ran === 2) {
            text('(Nervous voice) What was that?');
          }
          text(' ');
          if (t.ran === 3) {
            text('(Nervous voice) Are we really alone in here? What was that?');
          }
          text(' ');
          if (t.ran === 4) {
            text("I have no idea what Joseph might've wanted from a place like this.");
          }
          text(' ');
          if (t.ran === 5) {
            text('Are you sure we are alone?');
          }
          text(' ');
        });
        html('<br><br>');
      }
      text(' ');
      if (s.swamploot1 === 1) {
        html(
          "There's some leftover loot lying around, probably stored by the bandits who claimed this place as their home.<br>" +
            '<br>',
        );
      }
      text(' ');
      if (s.swamploot1 === 2) {
        text(' ');
        s.take = 1;
        html(
          ' <strong>5 units of Merchandise added to Inventory!</strong><br><strong>' +
            '12 units of Scrap metal added to Inventory!</strong><br><strong>' +
            '2 units of Steel added to Inventory!</strong><br><strong>5 c-boards added to Inventory!</strong> ',
        );
        s.swag += 5;
        text(' ');
        s.scrap += 12;
        text(' ');
        s.steel += 2;
        text(' ');
        s.cboards += 5;
        text(' ');
        delete s.swamploot1;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 3) {
      text(' ');
      include('DiceRolls');
      text(' ');
      t.str = true;
      text(' ');
      s.chance = s.masterstrength;
      text(' ');
      if (s.crew >= 1) {
        s.chance += 20;
      }
      text(' ');
      if (s.crew >= 2) {
        s.chance += 20;
      }
      text(' ');
      if (s.crew >= 3) {
        s.chance += 20;
      }
      text(' ');
      if (s.crew >= 4) {
        s.chance += 20;
      }
      text(' ');
      s.chance -= s.skillroll;
      text(' ');
      s.chance -= 20;
      text(' ');
      if (s.action10 === true && s.adpos2 === -1) {
        s.adpos2 = 0;
      }
      text(' ');
      if (s.adpos2 === -1) {
        text(' ');
        if (s.chance >= 1) {
          include('Success');
          html('<br><br> You manage to push the vault door open! ');
          s.manhole = true;
          text(' ');
          s.action10 = true;
        }
        text(' ');
        if (s.chance <= 0) {
          include('Fail');
          html("<br><br> It's too heavy! You could try again or bring a larger crew. ");
          if (s.skillroll >= 50 && s.skillroll <= 59) {
            text(' ');
            addmins(6);
            text(' ');
            s.daycount += 1;
            text(' ');
            s.stampoints -= 1;
            text(' ');
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.adpos2 === 0) {
        text(' ');
        s.pic = 90;
        html(
          " You make your way through the newly opened passage and step into a large, damp chamber. There's a foul stench in here - an overpowering mix of rot, stagnant water and something that seems to have died long ago and never been removed. <br>" +
            '<br>' +
            " The sight before you is no less depressing. What was once the station's main pumping chamber now stands as a ruined shadow of its former self, a monument to the decay of the technological mastery that once allowed humanity to tame Raana's untamed wetlands. <br>" +
            '<br>' +
            ' The massive copper pipes that once carried water through the facility were stripped away centuries ago. What remains are jagged mounting brackets, rusted machinery and empty conduits disappearing into cracked walls. <br>' +
            '<br>' +
            " The current occupants have done little to improve the chamber's atmosphere. Debris litters every corner of the room and other unspeakable filth cover much of the floor.  ",
        );
      }
      text(' ');
      if (s.adpos2 === 1) {
        html(
          ' Despite the decay and decrepitude, you decide to spend a couple of minutes investigating the room. <br>' +
            '<br>',
        );
        if (s.quest_bro === 9) {
          html(
            'Eager to find any clues that might reveal the fate of your brother, you stumble upon something… very peculiar. <br>' +
              '<br>' +
              'In one of the corners, there\'s a strange symbol crested by a set of odd "writings", for use of a better word. It seems to have been newly revealed.',
          );
        } else {
          text('Unfortunately, you fail to find anything interesting.');
        }
        text(' ');
        addmins(12);
        text(' ');
        s.daycount += 2;
        text(' ');
      }
      text(' ');
      if (s.adpos2 === 2) {
        text(' ');
        s.pic = 91;
        html(
          " You take a closer look at the writings. The oddest thing about them is that the inscriptions seem older than the actual building. They have been uncovered by removing the surrounding concrete, maybe deliberately or by chance – it's hard to tell. <br>" +
            '<br>',
        );
        if (s.aca >= 50) {
          el('div', { class: 'green' }, () => {
            text('Sufficient Academic skill value (');
            show(s.aca, '$aca');
            text('/50)!');
          });
          html(
            '<br><br>' +
              " After inspecting the symbols for a couple of minutes, you conclude that there's no human culture or language that's even remotely related to what you're observing. Truly fascinating.  ",
          );
        } else {
          el('div', { class: 'red' }, () => {
            text('Insufficient Academic skill value (');
            show(s.aca, '$aca');
            text('/50)!');
          });
          html(
            '<br><br>' +
              " It's very hard to deduce what this could mean. The writings might be related to a cult or a First Wave tribe. It's hard to tell for a layman such as yourself. ",
          );
        }
        text(' ');
      }
      text(' ');
      if (s.adpos2 === 3) {
        text(' ');
        s.pic = 90;
        text(' ');
        s.quest_bro = 10;
        text(
          " You spend roughly half an hour copying the writings for later use. Maybe there's a scientist or academist in Whitehaven who knows more about this. ",
        );
        addmins(30);
        text(' ');
        s.daycount += 5;
        text(' ');
        if (t.cathere === true) {
          html(
            '<br><br><strong>Caitlin:</strong> <em>' +
              "I don’t believe I can add anything to this mystery but I… I think I've seen something similar at the historical society. In one of their exhibition stands. My father was a doctor but also an avid history man. We went there a lot when I was a girl.</em>" +
              ' ',
          );
        }
        html('<br><br><br>');
        include('Journal');
        text(' ');
      }
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.scaving === 61) {
    text(' ');
    if (s.adpos === 0) {
      text(' ');
      s.pic = 93;
      text(
        " You're standing outside an abandoned farmstead. There's an almost completely crumbled barn next to a relatively intact cottage. Judging from nearby fireplaces and other leftovers, this place must be regularly used by vagrants passing through this area. ",
      );
    }
    text(' ');
    if (s.adpos === 1) {
      text(' ');
      s.pic = 94;
      text(
        " You enter the cottage through a squeaking door that's seen better days. A smell of mildew and decay hits you the moment you walk through the hallway into the main room.  ",
      );
      addmins(6);
      text(' ');
      s.daycount += 1;
      text(' ');
    }
    text(' ');
    if (s.adpos === 2) {
      text(' ');
      t.int = true;
      text(' ');
      addmins(18);
      text(' ');
      s.daycount += 3;
      text(' ');
      include('DiceRolls');
      text(' ');
      s.chance = s.masterint;
      text(' ');
      s.chance -= s.skillroll;
      text(' ');
      if (s.crew >= 2) {
        s.chance += 20;
      }
      text(' ');
      s.chance += 20;
      html(
        " You spend some time going through the main room and an adjacent sleeping chamber. There are several hay-laden spots in here that look like they're used as beds by drifters and urchins. Right now, the building seems empty, however. <br>" +
          '<br>',
      );
      if (s.swamploot2 === 1 && s.chance <= 0) {
        include('Fail');
        html(
          '<br><br>' +
            " Unfortunately, you're unsuccessful in finding anything of value in here. The place looks meticulously ransacked already. ",
        );
        t.nofind = true;
        text(' ');
      }
      text(' ');
      if (s.swamploot2 === 1 && s.chance >= 1) {
        text(' ');
        include('Success');
        html(
          '<br><br>' +
            " Scavengers must've emptied this house from all sellable loot decades ago and you're about to call it when you stumble upon something odd buried underneath a burlap sack in one of the rooms. <br>" +
            '<br>' +
            " It's something made out of brass, with strange patterns and decorations on the sides. It looks almost like an old antique oil-lamp. Or an incense burner used in churches.  ",
        );
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 3) {
      text(' ');
      s.pic = 95;
      html(
        ' <strong>Incense burner added to Inventory!</strong><br><br>' +
          " You feel there's something really special about this object. Maybe you could ask at The Church of The Holy Virgin in Westside as it looks Christian by nature. ",
      );
    }
    text(' ');
  }
  text(' ');
  if (s.scaving === 62) {
    text(' ');
    s.pic = 100;
    text(' ');
    if (s.adpos === 0) {
      html(
        ' You approach one of the docile-looking teenage nuns busy with cleaning chores in an adjacent alcove. After asking for Father Marinelli, the proprietor of this facility, the girl hurries away to fetch her Master. <br>' +
          '<br>' +
          " After less than three minutes, a middle-aged man dressed in a priest's robe, appears from behind a curtain ",
      );
      if (s.faction.christian.standing >= 4) {
        text("It's Father Marinielli – a familiar face you've run in with before");
      }
      html('. <br><br><strong>Father Marinelli:</strong> ');
      el('em', {}, () => {
        if (s.faction.christian.standing >= 4) {
          text('Ah, ');
          show(s.mctitle, '$mctitle');
          text('. We meet again. ');
        }
        text('How can I help you ');
        if (s.faction.christian.standing >= 4) {
          text('brother');
        } else {
          text('Sir');
        }
        text('? You asked for me.');
      });
      text(' ');
    }
    text(' ');
    if (s.adpos === 1) {
      html(
        ' <strong>You:</strong> <em>' +
          "Well. It happens that I have a special… artifact that bears the insignia of the old Christian church. It's here. Maybe you could tell me something about it?</em>" +
          '<br><br>' +
          ' You unveil the incense burner you found in Marston Swamps and hand it over to father Marinelli.  <br>' +
          '<br>' +
          " He looks astonished, not just from its inscriptions but also by the holder's impressive weight. <br>" +
          "<br><strong>Father Marinelli:</strong> <em>How… How did you come by this? It's truly unique!</em> ",
      );
    }
    text(' ');
    if (s.adpos === 2) {
      html(
        ' <strong>You:</strong> <em>' +
          "I found it in an old squatter's house. Down in Marston Swamps. Don’t know much about it really. God must've wanted me to uncover it and bring it here.</em>" +
          '<br><br><strong>Father Marinelli:</strong> <em>' +
          "Indeed. Indeed. Maybe it was stolen from a chapel somewhere. I've never seen it before, but… ehm, it's an ancient heirloom that was probably the center-piece of an altar. Next to the holy crucifix, of course. I'd say it's a Carolingian artifact, dating back to 800 or possibly 900 A.D. It's truly archaic.</em>" +
          ' ',
      );
    }
    text(' ');
    if (s.adpos === 3) {
      html(
        ' <strong>You:</strong> <em>' +
          "It's been in my home for generations. I remember it from when I was a child. Sadly, my father never lived long enough to tell me much about it.</em>" +
          '<br><br><strong>Father Marinelli:</strong> <em>' +
          "I see. Well, I'd say it's an ancient Frankish artifact, dating back to around 800 or 900 A.D. It's a priceless antiquity that belongs in a church.</em>" +
          ' ',
      );
    }
    text(' ');
    if (s.adpos === 2 || s.adpos === 3) {
      html('<br><br>');
      el('em', {}, () => {
        text(
          "In either case… What do you intend to do with this holy vessel? Since you've brought it here, I assume you want it back where it belongs? Gifting it to the Holy Virgin would be a tremendous deed – and I'll make it worth your while. Monetary-wise. It's all up to you, however. How about one thousand five hundred silver coins – and your name forever sanctified in the eyes of God? ",
        );
        if (s.faction.christian.standing >= 15) {
          text(
            "Of course, you've already helped us in the past, so whatever you decide, don't see my suggestions as a threat of throwing you out from our flock.",
          );
        }
      });
      html(
        '<br><br><strong>' +
          'Note! Keeping the incense burner and using it during homebased prayers will significantly increase your Devotion - if you belong or convert to the Christian faith!</strong>' +
          ' ',
      );
    }
    text(' ');
    if (s.adpos === 4) {
      html(
        '<strong>You:</strong> <em>' +
          "I think I'll hold on to this. It's too precious. But thanks for the information.</em><br><br>" +
          '<strong>Father Marinelli:</strong> <em>' +
          "Ehm. Alright. I understand. But make sure to keep it safe. It's really beyond what money can buy. Probably one of the oldest Christian artifacts on Raana today.</em>" +
          ' ',
      );
    }
    text(' ');
    if (s.adpos === 5) {
      html(
        ' <strong>You:</strong> <em>' +
          "That sounds great. A monetary token for something that's invaluable. But… I feel obliged to grant this artifact to the holy church. … Here you go.</em>" +
          '<br><br><strong>Father Marinelli:</strong> <em>' +
          'Thank you, brother. Your act will not go unnoticed, neither by God nor me. I guarantee you that. This will have an honorary place up at our altar.</em>' +
          "<br><br><strong>1,500 dollars added to Inventory!</strong><br><br> The Catholic Church's <strong>" +
          "Power value (+10)</strong> has increased! <br><br> The Catholic Church's <strong>" +
          'Treasury (-1,500)</strong> has decreased! <br><br> Your <strong>Standing (+2)</strong>' +
          ' toward the Catholic church has increased! ',
      );
      s.faction.christian.standing += 2;
      text(' ');
      s.faction.christian.power += 10;
      text(' ');
      s.faction.christian.money -= 1500;
      text(' ');
      s.cash += 1500;
      text(' ');
      delete s.swamploot2;
      text(' ');
    }
    text(' ');
    if (s.adpos === 6) {
      html(
        ' <strong>You:</strong> <em>' +
          "Ah! There will be no such thing. This piece is yours, father. I do not need any money. It belongs to the holy church. Here you go. It must be kept safe in these dark ages we're living in. May it be a tool to guide you in the mission God's people have on Raana.</em>" +
          '<br><br><strong>Father Marinelli:</strong> ',
      );
      el('em', {}, () => {
        text('Oh thank you. This deed of generosity will not go unnoticed. I can promise you that. Go in peace, ');
        if (s.masterage <= 35) {
          text('my son');
        } else {
          text('friend');
        }
        text('.');
      });
      html("<br><br> The Catholic Church's <strong>Power value (+10)</strong> has increased! <br><br>");
      s.faction.christian.power += 10;
      html(' Your <strong>Standing (+3)</strong> toward the Catholic church has increased!');
      s.faction.christian.standing += 3;
      text(' ');
      delete s.swamploot2;
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.scaving === 63) {
    text(' ');
    s.pic = 101;
    text(' ');
    if (s.adpos === 0) {
      html(
        ' You find Miss Swanson in a dilapidated lecture room at the end of the main corridor.  <br><br>' +
          ' The girl, who looks to be in her early teens, is sitting together with six other girls that are at least two or three years younger. <br>' +
          '<br><strong>Lydia:</strong> <em>' +
          'Rebecca, Sarah? You two take the Heimler route and see if there are any cherries to pi…  <br><br>' +
          ' (Looks at you) Eh? Hello? How can I help you? (suspicious gaze)</em><br><br><strong>You:</strong>' +
          ' <em>Sorry to interrupt. Miss Lydia Swanson I presume?</em><br><br><strong>Lydia:</strong> <em>' +
          'You presume right. What the hell do you want?</em> ',
      );
    }
    text(' ');
    if (s.adpos === 1) {
      html(
        ' <strong>You:</strong> <em>' +
          "Well, this bag of silver here will put you and the other girls here as far away as hell one can get. It's yours, all one hundred of them, if you answer some questions.</em>" +
          '<br><br>' +
          " The children look at the bag as if it was the Moon God himself standing before them. The black-haired girl, who's obviously Lydia, speaks out first: <br>" +
          '<br><em>' +
          'I can answer your questions and tell you a bonus story for all that silver, yes, Sir. Go ahead!</em>' +
          '<br><br><strong>You:</strong> ',
      );
      el('em', {}, () => {
        text(
          "(Laugh) We'll save the bonus story for later. Okay, this must've been many months ago, when you were younger. A man calling himself Joseph ",
        );
        show(s.pcLastName, '$pcLastName');
        text(
          ' came here and spoke to you about Marston Swamps. Do you remember? I want to know the details. All of it.',
        );
      });
      html('<br><br><strong>Lydia:</strong> ');
      el('em', {}, () => {
        text('That black-haired guy from ');
        show(s.pcLastName, '$pcLastName');
        text(
          "'s old place? Yeah. I remember him. He paid in silver too. He, ehm, asked us to keep an eye out on them raiders who's been paying Freebooter's holding on Temple Island. Yeah. Just a stone throw away from here. We should run up to his place the moment they left \"for work\", leaving the island unoccupied. Dunno why cuz' they always brought their valuables with them. That's all Joe asked for, I promise. It was good work though. Lots'a silver.",
        );
      });
      html(
        '<br><br><strong>You:</strong> <em>' + 'Alright girls, thanks for the information. Keep safe out there!</em>',
      );
      s.cash -= 100;
      html('<br><br>');
      include('Journal');
      text(' ');
      s.quest_bro = 9;
      text(' ');
    }
    text(' ');
    if (s.adpos === 2) {
      text(' ');
      t.mani = true;
      text(' ');
      include('DiceRolls');
      text(' ');
      s.chance = s.manipulate;
      text(' ');
      s.chance -= s.skillroll;
      text(' ');
      if (s.mcpower >= 20 || s.credit >= 20000) {
        s.chance += 30;
      }
      text(' ');
      if (s.crew >= 2) {
        s.chance += 20;
      }
      html(' <strong>You:</strong> ');
      el('em', {}, () => {
        html(
          "I want nothing more than this sweet little conversation to continue after I'm done here. But that, and how pleasant this day will be for you completely depends on your willingness to answer my questions. <br>" +
            '<br> A man calling himself Joseph ',
        );
        show(s.pcLastName, '$pcLastName');
        text(
          " came here and asked about Marston Swamps. Do you remember? I want to know the details. All of it. He was here maybe a year ago or so. Must've paid you pretty handsomely. In silver. ",
        );
      });
      html('<br><br>');
      if (s.chance >= 1) {
        text(' ');
        include('Success');
        html(
          '<br><br>' +
            " Your dominant words startle the girl, who responds with a docility that's completely different from the attitude she displayed a second ago. <br>" +
            '<br><strong>Lydia:</strong> ',
        );
        el('em', {}, () => {
          text('Eh… Eh… That black-haired guy from ');
          show(s.pcLastName, '$pcLastName');
          text(
            "'s old place? Y-Yeah. I remember him. He, ehm, asked us to keep an eye out on those raiders who's been paying Freebooter's holding out on Temple Island. Just two hundred yards away from here. We should run up to his place the moment they left \"for work\", leaving the island unoccupied. Dunno why cuz' they always brought their valuables with them. That's all Joe asked for, I swear. It was good work though. Lots'a silver, as you said.",
          );
        });
        html(
          '<br><br><strong>You:</strong> <em>' +
            'Thank you. I guess that was all. You can return to whatever it is you were doing.</em><br><br>',
        );
        include('Journal');
        text(' ');
        s.quest_bro = 9;
        text(' ');
      }
      text(' ');
      if (s.chance <= 0) {
        text(' ');
        include('Fail');
        html(
          '<br><br><strong>Lydia:</strong> <em>' +
            "Haha. Don't think you can scare me. I've dealt with guys 100 times tougher than you.</em> ",
        );
      }
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.scaving === 64) {
    text(' ');
    if (s.adpos === 0) {
      text(' ');
      if (s.faction.his.standing >= 10) {
        html(
          "As you're already a member of this esteemed society of scholars, you have no trouble rounding up a group of knowledgeable men down in the cigar room, hoping that at they could shed some light on this mystery. <br>" +
            '<br> One of them, Mr. Holcombe, a distinguished linguist, speaks out first: <br><br>',
        );
        el('em', {}, () => {
          text('So, Mr. ');
          show(s.pcLastName, '$pcLastName');
          text(', what did you want to discuss? A finding you say?');
        });
        text('  ');
      } else {
        html(
          "After asking one of the library keepers about the strange writings and that you'd need help deciphering them, he directs you to a group of men currently sitting in a smoke-filled cigar room further down the hallway. They seem to be occupied with the usual doings of The Society; discussing scientific topics, commenting on current state of affairs and throwing witty jokes at each other. <br>" +
            '<br><strong>Library keeper:</strong> <em>' +
            "Keep it short. Remember - you're talking to distinguished men that have a lot on their schedules.</em>" +
            '<br><br>' +
            ' After the keeper has informed the men of your presence, one of the scholars, an older fellow with a well-kept beard, stands up and shakes your hand, smiling politely. <br>' +
            '<br><strong>Mr. Holcombe:</strong> <em>' +
            "Pleasure to meet you. I'm Professor Holcombe. Master Keeper Joles said you needed help deciphering something? You've caught my interest.</em>" +
            ' ',
        );
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 1) {
      text(' ');
      t.bside = true;
      html(
        ' You hand over your copy of the strange writings recovered from the old pumping station, allowing the assembled scholars to examine it closely. <br>' +
          '<br>' +
          ' One of them, Professor Bentley, a renowned geographer from Whitehaven Academy, retrieves a pair of candleholders and places them nearby, casting enough light for the group to study the text in greater detail. <br>' +
          '<br>' +
          ' The men study the document for several minutes, exchanging hushed observations and theories among themselves. Most of it is unintelligible; a stream of academic jargon and half-finished conclusions. <br>' +
          '<br>' +
          ' Mr. Holcombe eventually looks up from the paper and turns his head toward you, his eyes lit with an almost childish curiosity: <br>' +
          '<br><em>This is... fascinating. Where did you find it?</em> ',
      );
    }
    text(' ');
    if (s.adpos === 2 || s.adpos === 3) {
      text(' ');
      t.bside = true;
      html(' <strong>You:</strong> ');
      el('em', {}, () => {
        if (s.adpos === 2) {
          text(
            'I found it out in Marston Swamps. In one of the old pumping stations. It was buried underneath the actual structure. So, it must be really old.',
          );
        } else {
          text(
            "I discovered this in my father's old library. It's become a… little project to find out what it really means. ",
          );
        }
      });
      html('<br><br><strong>Mr. Holcombe:</strong> ');
      el('em', {}, () => {
        if (s.adpos === 2) {
          text('Hmm… I believe the Academy would be interested in taking a closer look at this.');
        } else {
          text('Oh, I see. Interesting.');
        }
        text(
          " (Pauses for a moment) I recognize it. I've encountered writings like these before, though only on a handful of occasions. The academic consensus is that they're ",
        );
        action('First Wave', () => {
          s.history = 13;
          popup('History');
        });
        html(
          " gibberish, but I've never subscribed to that conclusion. I believe they're older than the First Wave. Much older. <br>" +
            '<br>' +
            " I'm afraid I can't help you decipher them. These writings are... not a field I've had the opportunity to study in any serious capacity. My knowledge extends little beyond a personal fascination and a sense of wonder whenever I've had the privilege of encountering something similar. <br>" +
            '<br>' +
            " I'll give you another lead, though. There's a young woman in Crow's End – an artifact collector by the name of Miss Stacey McClung. Her father, Professor Arth McClung, was one of the Academy's most respected scholars before he vanished years ago. <br>" +
            '<br>' +
            " From what I've heard, she's devoted a great deal of time to studying texts like these. And, believe it or not, there actually exists a sort of Rosetta Stone for this language – a First Wave document that appears to translate portions of it. <br>" +
            '<br>' +
            " That's the primary reason the Academy officially classifies these writings as the invention of some lost kingdom or forgotten tribe. Another theory is that First Wavers discovered the language and attempted to record or interpret it themselves. <br>" +
            '<br>' +
            ' Personally, I find all those contradicting explanations unsatisfying. If anything, the existence of such a translation suggests the opposite: that whoever wrote these symbols came long before the First Wave ever set foot on this planet. <br>' +
            '<br>' +
            " I'm afraid that's all I can tell you. As far as I'm aware, we don't possess any serious literature on the subject here at the Academy.",
        );
      });
      html('<br><br>');
      if (s.aca >= 60) {
        html(
          '<div class="green">Educated response effect (Academics 60+)!</div><br>' +
            ' You nod respectfully to the assembled gentlemen and say: <br><br><em>' +
            'If these writings truly predate the First Wave, then someone must have left them behind. Miss McClung sounds like exactly the person I need to speak with. <br>' +
            '<br>' +
            ' Anyway, thank you. Even unanswered questions can point a person in the right direction. I appreciate your help, gentlemen. Have a good day.</em>' +
            '<br><br> Your <strong>Historical Society Standing (+1)</strong> has increased! ',
        );
        s.faction.his.standing += 1;
        text(' ');
      } else {
        html(
          '<div class="red">Uneducated response effect (Academics &lt;59)!</div><br>' +
            ' You nod to the assembled gentlemen and say: <br><br><em>' +
            'Well, if someone wrote all this nonsense, then somebody had to be around before the First Wave. I dunno. Sounds like this Miss McClung gal is the one I ought to talk to next. <br>' +
            '<br>' +
            " Anyway, thanks for the help. (Disappointed sigh) Didn't get the answers I was looking for, but at least I've got somewhere to start. Cheers, gentlemen.</em>" +
            ' ',
        );
      }
      html('<br><br>');
      el('center', {}, () => {
        include('Journal');
        s.quest_bro = 11;
      });
      html('<br><br>');
    }
    text(' ');
  }
  text(' ');
  if (s.scaving === 65) {
    text(' ');
    if (s.adpos === 0) {
      text(
        " You're standing before what you believe to be the residence of Stacey McClung. Like many of Crow's End's wealthier homes, it is a stately Neo-Victorian structure, its ornate façade and steep gables reflecting an architectural style that swept across Europe during the 22nd century. ",
      );
      if (t.dunhamhere === true && s.quest_bro <= 11) {
        html(
          '<br><br><strong>Miss Dunham:</strong> <em>' +
            "Maybe we'll find some answers about Joseph here. I can't explain it, but I've got a good feeling about this girl.</em>" +
            ' ',
        );
      }
      text(' ');
      s.pic = 102;
      text('  ');
    }
    text(' ');
    if (s.adpos === 1) {
      s.knock = true;
      html(
        ' You walk up to the reinforced door and give it a firm knock. <br><br>' +
          ' Nearly a minute passes before you hear the clunk of locks disengaging from within. A moment later, the heavy door swings open. <br>' +
          '<br>' +
          ' The woman standing on the other side appears to be in her early twenties. She has to put a little weight behind the door to open it fully before stepping aside and greeting you with a polite smile. There is an unusual blend of beauty and intelligence about her, reflected most clearly in her bright green eyes and attentive expression. <br>' +
          '<br>' +
          " A large combat dagger hangs from her belt, serving as a subtle reminder that Crow's End, despite its well-kept facades, is not the sort of place where one leaves their safety entirely to chance – especially not if you're a young woman living alone. <br>" +
          '<br><strong>Woman:</strong> <em>Hello. How may I help you?</em> ',
      );
      s.pic = 103;
      text(' ');
    }
    text(' ');
    if (s.adpos === 2) {
      html(' <strong>You:</strong> ');
      el('em', {}, () => {
        text('My name is ');
        show(s.pcFirstName, '$pcFirstName');
        text('. I own the ');
        show(s.pcLastName, '$pcLastName');
        text(" estate down in Redhaven. You're Stacey McClung, correct?");
      });
      html('<br><br><strong>Stacey:</strong> ');
      el('em', {}, () => {
        text("That's right. (Smiles) The one and only. ");
        if (s.credit >= 10000) {
          text('I know who you are, Mr. ');
          show(s.pcLastName, '$pcLastName');
          text('. Your name comes up quite often here in Ikaanos.');
        }
      });
      html(
        '<br><br><strong>You:</strong> <em>' +
          "Good. There's something I'd like to discuss with you. I recently came across... well, something unusual, and I was told you might be able to help me make sense of it.</em>" +
          "<br><br> Stacey's smile widens slightly. Stepping aside, she gestures for you to enter. <br><br>" +
          ' The foyer beyond is far grander than you expected. Stone staircases rise toward the upper floors, while ornate tapestries and antique decorations adorn the walls, giving the impression of a miniature castle rather than a private residence. <br>' +
          '<br><strong>Stacey:</strong> <em>' +
          "Well, of course. I hope I can help. Looking at strange things is one of the few things I'm actually good at. (Laughs) At least most of the time. Come in.</em>" +
          ' ',
      );
      s.pic = 104;
      text('  ');
    }
    text(' ');
    if (s.adpos === 3) {
      text(' ');
      t.charm = true;
      text(' ');
      include('DiceRolls');
      text(' ');
      s.chance = s.mastercharm;
      text(' ');
      s.chance -= s.skillroll;
      html(
        ' <strong>You:</strong> <em>' +
          "Oh, you're Stacey, right? I'll admit, I expected someone a bit older. Much older, actually. (Chuckles) Instead I find someone who's both beautiful and smart. That's a rare combination in Ikaanos these days. (Charming smile)</em>" +
          '<br><br>',
      );
      if (s.chance >= 1) {
        text('  ');
        include('Success');
        html(
          '<br><br> The girl blushes, clearly caught off guard by the compliment. <br><br><strong>' +
            'Stacey:</strong> <em>' +
            "(Laughs) Oh, stop it. I'm really not that special. But... thank you. Ehm...</em><br><br>" +
            ' For a moment she seems to lose her train of thought, her cheeks still carrying a hint of color. <br>' +
            '<br>' +
            ' Stepping aside, she invites you into the foyer. The interior resembles a miniature castle, complete with stone staircases, ornate wall hangings and enough antique decorations to fill a museum. <br>' +
            '<br><strong>Stacey:</strong> <em>' +
            "What... Ehm, what was I...? Sorry. (Laughs) Oh! Right. What can I do for you? Got some artifacts you're looking to sell?</em>" +
            '<br><br><strong>You:</strong> <em>' +
            'Actually, no. I came to discuss something else. I recently found something rather unusual, and I was hoping you could help me figure out what it is.</em>' +
            '<br><br><strong>Stacey:</strong> <em>' +
            "Well, of course. That's more my field anyway. (Laughs) At least I hope it is. Alright then, let's have a look, shall we?</em>" +
            ' ',
        );
        s.stasex = 1;
        text(' ');
      }
      text(' ');
      if (s.chance <= 0) {
        text('  ');
        include('Fail');
        html(
          '<br><br>' +
            " The girl offers you a polite smile, though the reaction suggests she's heard similar compliments many times before. <br>" +
            '<br><strong>Stacey:</strong> <em>' +
            "Why, thank you, Sir. (Long pause) Anyway... was there some business you wished to discuss, besides trying to court me? Got any artifacts you're looking to sell?</em>" +
            '<br><br>' +
            ' She steps aside and gestures for you to enter. The foyer beyond looks more like the entrance hall of a miniature castle than a private home, complete with stone staircases and impressive wall hangings. <br>' +
            '<br><strong>You:</strong> <em>' +
            'Actually, no. I came about another matter. I recently came across a rather unusual find, and I was hoping you could help me interpret it.</em>' +
            '<br><br><strong>Stacey:</strong> <em>' +
            "Well, of course. That's supposed to be my specialty. (Laughs) Hopefully, anyway. Alright then, let's have a look, shall we?</em>" +
            ' ',
        );
      }
      text(' ');
      s.pic = 104;
      text(' ');
    }
    text(' ');
    if (s.adpos === 4 && s.adpos2 === 0) {
      html(
        ' <strong>You:</strong> <em>' +
          'Alright. Here it is. This is a copy of a large stone I recently examined. Do you recognize it?</em>' +
          '<br><br>' +
          ' Before taking a closer look, Stacey leads you into an adjoining studio room off the entry hall. She places the copy onto an old drawing board and begins studying it intently. <br>' +
          '<br><strong>Stacey:</strong> <em>' +
          "Yes... yes, I think I do. Interesting. This is a rather obscure variant. Probably older than the others I've had the pleasure of examining. It feels... incomplete.</em>" +
          '<br><br>' +
          ' Stacey falls silent as she continues to study the writing, her focus fully absorbed in the text. ',
      );
      s.pic = 105;
      text('  ');
    }
    text(' ');
    if (s.adpos2 === 1 && s.action1 !== true) {
      text(' ');
      s.pic = 106;
      html(
        ' <strong>You:</strong> <em>' +
          "I'm really interested in what it means. The Academy mentioned you had some way of deciphering writings of this nature. Please – it's personal. I need to know.</em>" +
          '<br><br>' +
          " Stacey looks at you with a faint smile, as though she's about to launch into a lecture on a subject she genuinely enjoys. <br>" +
          '<br><strong>Stacey:</strong> ',
      );
      el('em', {}, () => {
        html(
          "I suppose you want the long answer, given how eager you are for results. (Smiles) Don't worry - I won't ask where you found it. That's your business. A \"personal matter,\" as you said. <br>" +
            '<br>' +
            " Anyway, there are several competing theories about this language. Some claim it's tied to a cult that died out long before the Second Wave reached Raana. In the pre-Severance era, scholars even recovered a few limestone fragments with similar markings in Westside. But then ",
        );
        action('The Severance', () => {
          s.history = 2;
          popup('History');
        });
        html(
          ' happened, the so-called dark age, and academic interest collapsed. After that, Ikaanians were more concerned with enslaving and exploiting First Wavers than preserving their culture. <br>' +
            '<br>' +
            ' There are also older tribal legends, from isolated valleys untouched by slave hunters, describing encounters with what they called "angelic beings." Mainstream academics dismiss it as hallucination or ritual intoxication, but the consistency across regions is difficult to ignore. <br>' +
            '<br>' +
            " Personally, (smiles proudly) I believe this script, what I've started calling the Illarian Alphabet, originates from an intelligent non-human species that once inhabited Raana. Perhaps they still exist, deep underground or in distant, unexplored regions. It may even be that they made contact with early First Wave arrivals only a few centuries ago. The Illarian Cipher, as some call it, supports that idea. It was first identified by one of my grandfather's colleagues roughly fifty years ago in an abandoned temple. <br>" +
            '<br>' +
            ' Since then, it has allowed scholars to translate a handful of previously incomprehensible stones discovered across the continent over the last two centuries. The contents are extraordinary – descriptions of unknown realms, and references to ancient travelers who supposedly lived for millennia, carrying knowledge far beyond human understanding. <br>' +
            '<br>' +
            " I... I could try to translate your copy, if you'd like. No new inscriptions have surfaced in over seventy-five years, so this is quite an extraordinary find, at least for those of us who still study the Illarian theory. <br>" +
            '<br>' +
            " And forgive me if I'm rambling. I tend to do that when I get excited about my field. You're allowed to tell me to stop, ",
        );
        show(s.mctitle, '$mctitle');
        text(' (smiles). ');
      });
      text(' ');
      s.action1 = true;
      text(' ');
    }
    text(' ');
    if (s.adpos2 === 2 && s.action2 !== true) {
      html(' <strong>You:</strong> ');
      el('em', {}, () => {
        text('Have you ever run into my brother by any chance? Joseph ');
        show(s.pcLastName, '$pcLastName');
        text('?');
      });
      html(
        '<br><br><strong>Stacey:</strong> <em>' + 'Ehm, no, sorry. I haven’t. That name is not familiar to me.</em>  ',
      );
      s.action2 = true;
      text(' ');
    }
    text(' ');
    if (s.adpos2 === 3 && s.action3 !== true) {
      html(
        ' <strong>You:</strong> <em>' +
          'So, ehm… do you live here alone? I heard your father was a well-liked professor at the Academy. A collector of… peculiar things?</em>' +
          '<br><br>' +
          ' Stacey’s professional smile fades slightly as the conversation shifts into more personal territory – subjects she seems less comfortable discussing with strangers. <br>' +
          '<br><strong>Stacey:</strong> <em>' +
          'He is... yes. A so-called "esteemed" professor, despite his rather unusual theories and obsession with artifacts. That’s a hobby I ended up inheriting after his… decision to leave Ikaanos. I did try lecturing at the Academy myself, but it never quite felt like my world. I belong out there – on expeditions, not behind a desk. Books and research are just tools for what comes next. <br>' +
          '<br>' +
          ' My father collected things from all over the continents, especially after serving as a scout during the Border Wars. He brought back strange crafts from Gandaria, kept an entire collection of Beryll monkey tools, and even acquired several undocumented gemstones. His interest wasn’t limited to Raana either – he collected Earth artifacts as well. There’s a working miniature railway from the 1970s somewhere in this house, along with old magazines, 18th-century artwork and a substantial collection of Weiss paintings. <br>' +
          '<br>' +
          ' But there’s always room for more. I have buyers and collectors across the world. If you ever come across anything unusual or unique, I would be more than willing to pay for it.</em>' +
          ' ',
      );
      s.action3 = true;
      text(' ');
    }
    text(' ');
    if (s.adpos === 5) {
      html(
        '<strong>You:</strong> <em>' +
          'Alright. How long do you need to translate the texts? Should I return here tomorrow?</em><br><br>' +
          '<strong>Stacey:</strong> <em>' +
          "Ehm. I wanna work without getting disturbed. This could take a day. Or two days. I don’t know. I'll deliver it to you when I'm done. Okay? </em>" +
          ' ',
      );
    }
    text(' ');
    if (s.adpos === 6) {
      html(
        '<strong>You:</strong> <em>' +
          "I'll be waiting for you. Thank you again. We'll discuss a fair price once you've finished. I promise.</em>" +
          '<br><br><strong>Stacey:</strong> <em>' +
          'Sounds good, Sir. Well. I better get to work! See you later.</em>',
      );
      s.quest_bro = 12;
      html('<br><br><br>');
      include('Journal');
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.scaving === 66) {
    text(' ');
    if (s.adpos === 0) {
      html(
        "Just when you were about close the gate behind you, Miss Stacey McClung appears from out of nowhere, looking excited and energized – despite the dark circles under her eyes that tell she's recently pulled an all-nighter. <br>" +
          '<br><strong>Stacey:</strong> ',
      );
      el('em', {}, () => {
        text('Mr. ');
        show(s.pcLastName, '$pcLastName');
        text(
          ". There you are! Okay. It's done. Do you have a place where we can sit down and discuss its content? It's really awesome. Bring some coffee. We're gonna need it.",
        );
      });
      text(' ');
      s.pic = 107;
    }
    text(' ');
    if (s.adpos === 1) {
      html(
        'You take Stacey to your office and make sure the door is properly locked behind you before asking her to present her findings. <br>' +
          '<br>' +
          ' Silently, with a wry smile on her face, Stacey removes her backpack and takes out your copy of the unknown inscriptions, placing it on the table between you. She then reveals a scroll made out of parchment, filled with small, meticulous letters. Fortunately, those letters belong to the familiar Latin alphabet. <br>' +
          '<br><strong>Stacey:</strong> <em>' +
          "Alright. There's one thing you need to know about the Illarian written language. A single hieroglyph can contain up to a dozen sentences. It's very, very advanced. Compare it to Hanzi, but with six additional dimensions. It's all in the curls and their interactions with the line you drew before. It's very neat, in a way. Very intelligent. You can write a minor novel with just three spirals. <br>" +
          '<br>' +
          " Anyway, this also means it's a ton of text we're dealing with here. I have it all copied down but it'll probably take several hours should I read it out loud so I'll present the short, audience-friendly version, okay? <br>" +
          '<br>' +
          ' This… Manuscript, or whatever we should call it, is an instruction on how to start up and control some form of machinery. (Pause) Yeah. And it gets even weirder. <br>' +
          '<br>' +
          ' I suspect the machinery is just a lock to enter something that reveals an even grander secret inside. Considering how advanced the lock seems to be – at least in the simple minds of us humans, and the effort to put it all down in writing, I believe this could be instructions on how to open a "city gateway" – at least that\'s what they\'re called. You see, other stones have briefly mentioned such gateways and how they were created to protect its inhabitants from a dangerous threat coming from "the darkness between the stars".  <br>' +
          '<br>' +
          " There's no guidance on where this gateway is, however, so the excitement stops at that. (Smiles curiously) Unless you happen to have a map somewhere. Anyway. That's all.  </em>" +
          ' ',
      );
      s.pic = 108;
    }
    text(' ');
    if (s.adpos === 2 && s.adpos2 === 0 && s.adpos3 === 0) {
      html(
        " <strong>You:</strong> <em>Excellent work. And fast! I'm impressed. Thank you.</em><br><br><strong>" +
          'Stacey:</strong> <em>' +
          "My pleasure (smile). I have to say… this was the most exciting task I've had all year. </em> ",
      );
    }
    text(' ');
    if (s.adpos === 3 && s.adpos2 === 0 && s.adpos3 === 0) {
      text(' ');
      t.charm = true;
      text(' ');
      include('DiceRolls');
      text(' ');
      s.chance = s.mastercharm;
      text(' ');
      s.chance -= s.skillroll;
      text(' ');
      if (s.stasex >= 1) {
        s.chance += 20;
      }
      html(
        ' <strong>You:</strong> <em>' +
          "You've mesmerized me once again, Miss McClung. Wow. Your wits are unchallenged – only your beauty is of a higher class. Thank you, thank you!</em>" +
          '<br><br>',
      );
      if (s.chance >= 1) {
        text(' ');
        include('Success');
        html('<br><br><strong>Stacey:</strong> ');
        el('em', {}, () => {
          text('(Blushing) Oh. ');
          if (s.stasex >= 1) {
            text("Again, you're such a gentleman. I… I'm not used to all this flattery.");
          }
          text(' Well… So… Anyway. I guess I should get going then.');
        });
        text(' ');
        s.pic = 109;
        text(' ');
        if (s.stasex === undefined) {
          s.stasex = 1;
        } else {
          s.stasex += 1;
        }
        text(' ');
      }
      text(' ');
      if (s.chance <= 0) {
        text(' ');
        include('Fail');
        html(
          '<br><br><strong>Stacey:</strong> <em>' +
            "Oow. You're so sweet (fake smile). Anyway. I guess I should get going. Don't wanna leave my house for too long. Got a customer coming today.</em>" +
            ' ',
        );
      }
      text(' ');
    }
    text(' ');
    if (s.adpos2 === 1 && s.action2 !== true) {
      html(
        ' <strong>You:</strong> <em>' +
          'By the way… this is a rather odd question, and I don’t even know if there will be any kind of rescue mission, but…</em>' +
          '<br><br><strong>Stacey:</strong> <em>Sorry – rescue mission?</em><br><br><strong>You:</strong> ',
      );
      el('em', {}, () => {
        text('Yes. Alright, I’ll explain. (Long pause) My older brother, Joseph ');
        show(s.pcLastName, '$pcLastName');
        text(
          ', went missing many months ago. I have reason to believe these writings were important to him somehow. There are still too many unanswered questions, and I’m not prepared for everything yet, but I… I was wondering if you might be interested in joining me on an expedition. Or a rescue mission, if you will.',
        );
      });
      html(
        '<br><br><em>' +
          'I think you could be very useful in helping track down his whereabouts, and it would also give you a chance to study this mystery further.</em>' +
          '<br><br>' +
          ' Stacey looks at you for a moment – then her smile returns, brighter now, edged with excitement. <br>' +
          '<br><strong>Stacey:</strong> <em>' +
          'Oh! Well… I suppose I could make some room in my schedule. (Smiles) I’d love to, actually. That sounds fascinating. Just give me a day or two notice so I can arrange someone to look after the house while I’m away. <br>' +
          '<br>' +
          " I'll also do some additional research about this and everything else you've found. That'll probably take a week. Come by my residence in half-a-dozen days or so. Use the back entrance to the kitchen, sometimes I won't hear if anyone's knocking on the front door.  </em>" +
          '<br><br><strong>You:</strong> <em>' +
          'Sounds great. A week from now. Back entrance. (Smiles) Got it.</em> ',
      );
      s.action2 = true;
      text(' ');
      t.stopbe = true;
      text(' ');
    }
    text(' ');
    if (t.stopbe !== true) {
      text(' ');
      if (s.adpos3 === 1 && s.action1 !== true) {
        html(
          ' <strong>You:</strong> <em>Oh. Before you leave. How would you like to be compensated for this?</em>' +
            '<br><br><strong>Stacey:</strong> <em>' +
            "Ah. Of course. Well. Tell you what. Give me the location of this stone, so I can study it further, and I'll not charge you anything. Deal? Otherwise, it's the usual $1,000.</em>" +
            ' ',
        );
        s.action1 = true;
      }
      text(' ');
      if (s.adpos3 === 2) {
        html(
          '<strong>You:</strong> <em>' +
            'That seems fair. I found this in the old pumping station in Outer Marston Swamps. On that small island? You know where it is?</em>' +
            '<br><br><strong>Stacey:</strong> <em>' +
            'Oh. Yeah. Next to that old Skyguard fortress? I know it. Thank you.</em> ',
        );
      }
      text(' ');
      if (s.adpos3 === 3) {
        html(
          ' <strong>You:</strong> <em>' +
            "That place will be swarming with raiders again in a day or two. I'll give you the money, while also saving your life it seems!</em>" +
            '<br><br><strong>Stacey:</strong> <em>' +
            '(Fake smile) Haha. I can manage myself. But again, I respect your decision. Thank you.</em><br><br>' +
            '<strong>1,000 dollars have been removed from your Inventory!</strong> ',
        );
        s.removebutt = true;
        text(' ');
        s.cash -= 1000;
        text(' ');
      }
      text(' ');
      if (s.adpos3 === 4) {
        html(
          ' <strong>You:</strong> <em>' +
            "Are you fucking kidding me? A thousand dollars for translating some doodles? Haha. That's some compensation. I could take you out for a coffee, with a happy ending. There will be no silver coins coming your way, Miss.</em>" +
            '<br><br><strong>Stacey:</strong> <em>' +
            "Ah, don't bother. I knew you were an asshole right from the start. Good day, Sir.</em><br><br>" +
            '<strong>House McClung artifact location</strong> has been disabled! <br><br> Your <strong>' +
            'Manipulate skill (+2)</strong> has increased!',
        );
        s.manipulate += 2;
        text(' ');
        t.noart = true;
        text(' ');
        s.pic = 110;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos3 >= 2) {
      text(' ');
      s.quest_bro = 15;
      text(' ');
      if (t.noart !== true) {
        html('<br><br><strong>House McClung artifact location</strong> enabled! ');
        s.staart = 1;
        text(' ');
      }
      html('<br><br><br><center> <div class="blink_me"><strong>Journal updated!</strong></div> </center>');
    }
    text(' ');
  }
  text(' ');
  if (s.scaving === 67) {
    text(' ');
    if (s.adpos === 0) {
      html(
        'You enter the Helver Street apartment complex, a well-known housing unit for wealthy upper middle-class students and lecturers. <br>' +
          '<br>' +
          ' A guardsmaid, standing behind a counter in the crammed lobby, penetrates you with a gaze of steel as you enter the building. <br>' +
          '<br><strong>Guardsmaid:</strong> ',
      );
      el('em', {}, () => {
        if (s.mcpower >= 25) {
          text('Yes, what d… Oh, sorry, I didn’t recognize you, Mr. ');
          show(s.pcLastName, '$pcLastName');
          text('. How can I help you?');
        } else {
          text("(Cough) Hello, Sir. What do you want? I see you're not a resident here. Do you have an appointment?");
          if (s.followers >= 3) {
            text(" (Eyes your Followers) You're brining quite the crowd inside.");
          }
        }
      });
      text(' ');
      s.dooropen1 = true;
      s.pic = 111;
      text(' ');
    }
    text(' ');
    if (s.adpos === 1 && s.action1 !== true) {
      html(
        ' <strong>You:</strong> <em>' +
          "I'll be off fairly quickly. I'm searching for Mr. Henry Atlow. Can you help me?</em><br><br><strong>" +
          'Guardsmaid:</strong> <em>' +
          "Oh. Mr. Atlow. Yes. (Long pause) Haven't you heard? Are you an associate of his? I'm sorry but young Mr. Atlow went missing many months ago.  </em>" +
          ' ',
      );
      s.action1 = true;
      text(' ');
    }
    text(' ');
    if (s.adpos === 2 && s.action2 !== true) {
      html(
        " <strong>You:</strong> <em>Oh. Yes. I've heard the rumors. When did he disappear?</em><br><br>" +
          '<strong>Guardsmaid:</strong> <em>' +
          "It was a rather long time ago. Winter of -88 I believe. It was quite the fuss as he was a fully sworn professor. A very bright, young man I'd have to say. It's really sad.</em>" +
          ' ',
      );
      s.action2 = true;
      text(' ');
    }
    text(' ');
    if (s.adpos === 3 && s.action3 !== true) {
      html(
        ' <strong>You:</strong> <em>' +
          'Ah. Did… ehm, did he have any strange visitors right before he went missing? Did you notice anything odd at all?</em>' +
          '<br><br><strong>Guardsmaid:</strong> <em>' +
          "Strange visitors? What do you mean? There's a lot of people running up and down these stairs but I can't say I remember anything that stood out regarding Mr. Atlow. Sorry, it was a rather long time ago and my memory isn’t what it was.</em>" +
          ' ',
      );
      s.action3 = true;
      text(' ');
    }
    text(' ');
    if (s.adpos === 4) {
      text(' ');
      t.mani = true;
      text(' ');
      include('DiceRolls');
      text(' ');
      s.chance = s.manipulate;
      text(' ');
      s.chance -= s.skillroll;
      html(
        ' <strong>You:</strong> <em>' +
          'Anyway. I need access to his room. It is of great importance. For Mr. Atlow and anyone else involved or affected by his disappearance.</em>' +
          '<br><br>',
      );
      if (s.mcpower >= 10) {
        el('center', {}, () => {
          el('div', { class: 'green tex18px' }, () => {
            text('Sufficient Power Value (');
            show(s.mcpower, '$mcpower');
            text('/10)!');
          });
        });
        html('<br><br><strong>Guardsmaid:</strong> ');
        el('em', {}, () => {
          text(
            "Ehm, normally that’s nothing I'd allow unless you're under Skyguard jurisdiction but since… Since it's you, Mr. ",
          );
          show(s.pcLastName, '$pcLastName');
          text(
            ", I guess a quick look wouldn’t hurt. You're in luck. His uncle in New Tokyo paid three years in advance for his rent so his room should be intact. Here's the key. Room number 14.",
          );
        });
        text('  ');
      }
      text(' ');
      if (s.mcpower <= 9) {
        text(' ');
        if (s.chance >= 1) {
          text(' ');
          include('Success');
          html(
            '<br><br><strong>Guardsmaid:</strong> <em>' +
              "Oh. Well. Normally that’s not allowed but I guess it wouldn’t hurt anyone. And you're in luck. His uncle in New Tokyo paid three years in advance for his rent so his room should still be intact. Normally I'd have his room vacated and rented out to someone else by now. Here's the key. Room number 14.</em>" +
              ' ',
          );
        }
        text(' ');
        if (s.chance <= 0) {
          text(' ');
          include('Fail');
          html(
            '<br><br><strong>Guardsmaid:</strong> <em>' +
              "Sorry, no. I hope you understand. You're obviously not under Skyguard jurisdiction and I'm a lawful person that believe in our great republic (smile).</em>" +
              ' ',
          );
        }
        text(' ');
      }
      text('  ');
    }
    text(' ');
    if (s.adpos === 5) {
      html(
        ' You take out five shiny golden coins and place them discretely in front of the guardsmaid. <br><br>' +
          '<strong>You:</strong> <em>' +
          "I'd compensate you, of course, for the trouble. We both want Mr. Atlow to return safe and alive, don’t we? </em>" +
          '<br><br><strong>Guardsmaid:</strong> <em>' +
          "Ehm. When you put it like that. Of course. I'd very much like to see Mr. Atlow returning. You have ten minutes. Here's the key. Room number 14.</em>" +
          ' ',
      );
    }
    text(' ');
    if (s.adpos === 6) {
      text(' ');
      addmins(6);
      text(' ');
      s.daycount += 1;
      html(
        ' You walk up a narrow wooden staircase and head through a creaking corridor before entering door number 14. <br>' +
          '<br>' +
          " It reveals a picturesque little room filled with old books and other oddities. You see the full collection of Encyclopedia Raanica, all 34 volumes, the Biologicae Adornis, Hemter's Fusion and at least a dozen other titles that a prominent professor should own.  <br>" +
          '<br> Crowning his bed is a large painting of Eric Kandor, the founding dean of Whitehaven Academy. ',
      );
      s.pic = 112;
      text(' ');
      s.stairs = true;
      text(' ');
    }
    text(' ');
    if (s.adpos === 7) {
      html(
        " You spend some time investigating Mr. Atlow's apartment. Unfortunately, the room seems to lack items that would be of a personal nature, like diaries or notes. <br>" +
          '<br>' +
          " You spot something interesting, however; an unopened letter, obviously delivered after his disappearance, has been pushed underneath the door, ending up between the shoe rack and Mr. Atlow's umbrella. <br>" +
          '<br>',
      );
      if (t.gengirl !== undefined) {
        text(' ');
        el('strong', {}, () => {
          show(t.gengirl, '_gengirl');
          text(':');
        });
        html(" <em>The order he's kept in here is truly fascinating. Everything is so… neat.</em> ");
      }
      text('   ');
      addmins(30);
      text(' ');
      s.daycount += 5;
      text(' ');
      s.stampoints -= 1;
      text(' ');
    }
    text(' ');
    if (s.adpos === 8) {
      html(
        ' You decide to pick up and open the letter. <br><br><strong>NOTE!</strong>' +
          " You must read the paper you've found (Clues &amp; Discoveries) before leaving. ",
      );
      s.atlow = 3;
      text(' ');
      s.openbook = true;
      text(' ');
      s.noclick = true;
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.scaving === 68) {
    text(' ');
    if (s.adpos === 0) {
      html(
        " You're standing in front of an old pre-severance watchtower, occasionally maintained by Skyguard troops when they're performing raids in these areas. <br>" +
          '<br> It seems abandoned right now, however.  ',
      );
    }
    text(' ');
  }
  text(' ');
  if (s.scaving === 69) {
    text(' ');
    if (s.adpos === 0) {
      text(' ');
      s.pic = 116;
      html(
        " You're allowed inside the McClung residence – where Stacey greets you with her usual, warm smile. <br>" +
          '<br><strong>Stacey:</strong> ',
      );
      el('em', {}, () => {
        text(' ');
        if (s.stasex === undefined || s.stasex === 0) {
          text(' Hello again! So, got any artifacts to sell? ');
        }
        text(' ');
        if (s.stasex === 1) {
          text(' (Blushing) Oh, hello again. So, ehm, got any artifacts to sell? ');
        }
        text(' ');
        if (s.stasex === 2) {
          text(
            " (Blushing) Well, hello handsome. So, you have any artifacts that could make this lonely girl's day better? ",
          );
        }
        text(' ');
      });
      text(' ');
    }
    text(' ');
    if (s.adpos === 1) {
      el('div', { class: 'storybox' }, () => {
        el('div', { class: 'row' }, () => {
          el('div', { class: 'resholder lighthover' }, () => {
            action(
              () => {
                image(s.imgpath + '/Stuff/commonartbutt.png');
              },
              () => {
                text(' \t');
                goto('Scaving');
                text(' \t');
                s.event = 45;
                text(' \t');
                s.action = 1;
                text(' ');
              },
            );
          });
          el('div', { class: 'resholder lighthover' }, () => {
            action(
              () => {
                image(s.imgpath + '/Stuff/uncommonartbutt.png');
              },
              () => {
                text(' \t');
                goto('Scaving');
                text(' \t');
                s.event = 46;
                text(' \t');
                s.action = 1;
                text(' ');
              },
            );
          });
          el('div', { class: 'resholder lighthover' }, () => {
            action(
              () => {
                image(s.imgpath + '/Stuff/rareartbutt.png');
              },
              () => {
                text(' \t');
                goto('Scaving');
                text(' \t');
                s.event = 47;
                text(' \t');
                s.action = 1;
                text(' ');
              },
            );
          });
        });
      });
    }
    text(' ');
    if (s.adpos === 2) {
      text(' ');
      addmins(18);
      text(' ');
      s.daycount += 3;
      html(
        ' You open your satchel and show Stacey the hieroglyphs you found on that odd statue in the palace gardens. <br>' +
          '<br><strong>You:</strong> <em>' +
          "I want to you take a look at this. It's a copy from a 4-feet, strange-looking statue crowned by a red stone, located within the Palace Gardens.</em>" +
          '<br><br> Stacey looks through the document for a couple of minutes and then responds: <br><br><em>' +
          "Ah, The Palace you say? This must be from the Akeley stone. I've heard about it. Excavated by a famous Academy professor in the late 2300s. It disappeared in the great chaos ravaging Ikaanos during that time but rumors suggest that it was captured by a warlord-turned-senator. <br>" +
          '<br>' +
          " Anyway, nice to finally hear a rumor with some solid evidence. I can translate these. It's not based on the three-dimensional geometry type so I'll have it ready in a couple of minutes. Let me just get my book. </em>" +
          '<br><br>' +
          " Stacey returns with a century-old leather tome and starts working meticulously with the document you've provided her. After about 15 minutes, she turns toward you, holding a new piece of paper with the translation [Stacey's comments]: <br>" +
          '<br><em>Interesting. Very interesting.</em><br><br><strong>' +
          ' In the ruve [timespan/age] of Umilreth, second reva [moon-related almanac] a star-spanning vessel entered this place and built a temple [or place of honoring, hard to differentiate whether it\'s religion, nostalgy or nature acknowledgement] that pulsates the echo of our race\'s presence through the stone of duccur [Red, hot stone coming from a planet\'s core]. The gate"s" [or door"s"] are in the sucura phase [unknown meaning] giving us access to many worlds [or "lands"], where we will spread the seeds of our knowledge [or "spiritual presence"] to those who come after us. <br>' +
          '<br>' +
          ' Those who speak [or understand] sepia [language, "tongue" or communication] are ready [or have access to, are "allowed to use"] the map to detail the second coming. </strong>' +
          '<br><br><strong>Stacey:</strong> ',
      );
      el('em', {}, () => {
        html(
          "I mean, wow. Okay… (panting). So, a scholar, doing her classic information evaluation, would say this is probably first wave-stuff. I recognize the use of \"duccur\", that's a mineral mined north of New Eden. The first-wavers could've picked it up from something else, though. We have unconfirmed sources that first-wavers could read this language too, that we're not the only ones who've translated it. Some sources also say that first-wavers made <strong>" +
            'first</strong>' +
            " contact with other beings. But that's firmly rejected at The Historical Society.  <br><br>" +
            " Anyway, the rest here is just... Holy cow. Spaced-out. It's a great archeological find, Mr. ",
        );
        show(s.pcLastName, '$pcLastName');
        text('. Digging in the republic gardens is just as digging out in the dirt (laughter).');
      });
      html('<br><br> Your <strong>Occult skill (+1)</strong> has increased! ');
      s.occult += 1;
      text(' ');
      s.quest_rpal = 2;
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.scaving === 70) {
    text(' You successfully convert your wife! ');
    s.w_traitrel = s.mcrel.faith;
    text(' ');
  }
  text(' ');
  if (s.scaving === 71) {
    text(' ');
    if (s.adpos === 0) {
      text(' ');
      s.pic = 118;
      html(
        ' You knew you spotted the girl roaming around here the other day.  <br><br>' +
          " Outside the abandoned cellar of House Cinta, you find the oldest of the three girls who've pestered you for months. She's obviously been sneaking in and out of the Cinta mansion's lower levels, where the strict elderly couple don't roam anymore. <br>" +
          '<br><strong>Urchin girl:</strong> ',
      );
      el('em', {}, () => {
        text('(Whispering) Mr. ');
        show(s.pcLastName, '$pcLastName');
        text(". Over here! I'm so happy that you came. I don’t know who else I could turn to.");
      });
      text(' ');
    }
    text(' ');
    if (s.adpos === 1 && s.adpos2 !== 1) {
      text(' ');
      s.pic = 119;
      html(
        ' <strong>You:</strong> <em>Yeah. Alright. What happened?</em><br><br><strong>Urchin girl:</strong>' +
          ' <em>' +
          "(Long pause) Oh, I don’t know where to start. We did some things we shouldn’t have done and eventually caught the police's attention. The Skyguard. And you know how it works; they issue a warrant and give it to slave hunters. <br>" +
          '<br>' +
          ' Three men came to our camp a couple of nights ago and said they had a warrant for our arrest and that it was enough for a life time of slavery. Those bastards decided to have some fun with their "catch" before hauling us off. I escaped and left my two friends behind. Amanda and Tille. I\'m such a coward. I should\'ve waited for them but those hunters had pipe guns! I heard their screams for help. I can only imagine what the slavers did to them. <br>' +
          '<br>' +
          ' While hiding out in Marston Swamps, I heard Amanda and Tillie were taken down to Watery Eyes and sold to a far-away rancher who needed "pleasure girls". They hauled off my friends to Lake City about three days ago. And it\'s my fault. I should\'ve saved them! (Sobbing) </em>' +
          ' ',
      );
    }
    text(' ');
    if (s.adpos === 1 && s.adpos2 === 1 && s.action1 !== true) {
      html(
        ' <strong>You:</strong> <em>' +
          "It's not much we can do about it now. They're slaves by law. Their fate is sealed. I cannot risk anything to help them, you know that, right?</em>" +
          '<br><br><strong>Urchin girl:</strong> <em>' +
          "(Sobbing) I know… I know. Please. I have nowhere to go. I'll do anything if you can help me!</em> ",
      );
      s.action1 = true;
      text(' ');
    }
    text(' ');
    if (s.adpos === 2 && s.urchready === undefined) {
      html(
        ' <strong>You:</strong> <em>' +
          'You could come and live at my place. I\'ll take you in. There might be some things I "require" of you but as long as you do as I say, things will be good for you. I promise.</em>' +
          '<br><br><strong>Urchin girl:</strong> <em>' +
          "Yeah. Yeah, I understand. Please, I just don’t want that warrant sniffing down my neck for the rest of my life. I'll sign anything. Just… help me!</em>" +
          '<br><br>',
      );
      if (t.okadd !== true) {
        html(
          '<strong>Your household is unfortunately full at the moment. <em>Urchin girl</em>' +
            " will remain as a POI until you're ready to take her in!</strong>",
        );
      }
      text(' ');
      s.urchready = 1;
      text(' ');
    }
    text(' ');
    if (s.adpos === 3) {
      html(
        ' <strong>You:</strong> <em>' +
          "You'll eventually face the same fate as your friends. If not worse! I'll drop my spunk down your throat in a couple of years, when you're workin' as a floor crawler at Furry's! Have a nice life (laughter)!</em>" +
          '<br><br> You leave the sobbing girl behind you as you head out to the town square again. ',
      );
      s.killurch = 1;
      text(' ');
    }
    text(' ');
    if (s.adpos === 5) {
      text(' ');
      t.outadd = 204;
      text(' ');
      t.call = 204;
      text(' ');
      include('IncludeSlave');
      text(' ');
      s.killurch = 100;
      text(' ');
      t.noadd = true;
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.scaving === 72) {
    text(' ');
    if (s.adpos === 0) {
      html(
        " You're standing inside a water-infested industrial building, known to house one of the entrances to The Underworld. <br>" +
          '<br>' +
          " Coughs, snarls and distant voices can be heard further inside the building. It's obvious that this place is already occupied by a large number of squatters. <br>" +
          '<br> You can either leave this moon-forsaken place or continue forward. ',
      );
      s.pic = 120;
      text(' ');
    }
    text(' ');
    if (s.adpos === 1) {
      text(' ');
      addmins(6);
      text(' ');
      s.daycount += 1;
      text(
        ' After walking through a dense network of corridors and debris-ridden rooms, you reach one of the basement doors leading down to The Underworld. ',
      );
      if (t.anselhere === true) {
        html('<br><br>');
        t.ran = random(1, 6);
        html('<strong>Ansel:</strong> ');
        el('em', {}, () => {
          text(' ');
          if (t.ran === 1) {
            text(
              "I heard the prostitutes down here are dirt cheap. Yeah, I HEARD. I wouldn't pick one for myself. I've become too spoiled with Redhaven quality goods (grin).",
            );
          }
          text(' ');
          if (t.ran === 2) {
            text('I have your back, brother.');
          }
          text(' ');
          if (t.ran === 3) {
            text(
              'Back in my younger years I actually spent a month down here. Couldn’t stand the smoke, though. I coughed my lungs out.',
            );
          }
          text(' ');
          if (t.ran === 4) {
            text('I heard you can walk for days in the catacombs down here. An undercity as big as Ikaanos itself.');
          }
          text(' ');
          if (t.ran === 5) {
            text("Good you brought me with you, brother. I'm familiar with this place.");
          }
          text(' ');
          if (t.ran === 6) {
            text("Don’t give anything to the beggars, okay? They'll throw themselves over you like feral wrool cats.");
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      s.pic = 121;
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.scaving === 73) {
    text(' ');
    t.defense = 0;
    text(' ');
    t.escaping = true;
    text(' ');
    t.nomenu = true;
    text(' ');
    if (s.mch.yardslot6.level2 >= 1) {
      t.defense = 5;
      text(' ');
    }
    text(' ');
    if (s.mch.yardslot6.level2 >= 2) {
      t.defense = 10;
      text(' ');
    }
    text(' ');
    if (s.mch.yardslot6.level2 >= 3) {
      t.defense = 20;
      text(' ');
    }
    text(' ');
    if (s.slesc === 3) {
      text(' ');
      t.npc = s.npc[s.c_npc];
      text(' ');
      t.av_int = t.npc.int;
      text(' ');
      t.av_willpower = t.npc.willpower;
      text(' ');
      t.av_melee = t.npc.melee;
      text(' ');
      t.av_ranged = t.npc.ranged;
      text(' ');
      t.av_dex = t.npc.dex;
      text(' ');
      t.av_str = t.npc.str;
      text(' ');
      t.girlname = t.npc.girlname;
      text(' ');
      t.girlnames = t.npc.girlnames;
      text(' ');
      t.girlid = t.npc.girlid;
      text(' ');
      t.weapon = t.npc.weapon;
      text(' ');
      t.survival = t.npc.survival;
      text(' ');
      t.meleeweapon = t.npc.meleeweapon;
      text(' ');
    }
    text(' ');
    t.dexbonus = 0;
    text(' ');
    if (t.av_dex >= 60) {
      t.dexbonus = +5;
    }
    text(' ');
    if (t.av_dex >= 70) {
      t.dexbonus = +15;
    }
    text(' ');
    if (t.av_dex >= 80) {
      t.dexbonus = +25;
    }
    text(' ');
    if (s.adpos === 0) {
      s.skillroll = random(1, 100);
      el('div', { class: 'row ulsmall' }, () => {
        el('div', { class: 'vendorleft' }, () => {
          html('<div class="signvendor"> Use Guards </div><br>');
          if (s.useguard === 0) {
            text(' ');
            link('Yes', 'Scaving', () => {
              s.useguard = 1;
            });
            html('<div class="tex6px"><br></div><p class="ulsmallselect">No</p>');
          }
          text(' ');
          if (s.useguard === 1) {
            html('<p class="ulsmallselect">Yes</p><div class="tex6px"><br></div>');
            link('No', 'Scaving', () => {
              s.useguard = 0;
            });
            text(' ');
          }
        });
        el('div', { class: 'vendorleft' }, () => {
          if (s.ownhounds >= 1) {
            html('<div class="signvendor"> Use Hounds </div><br>');
            if (s.usehounds === 0) {
              text(' ');
              link('Yes', 'Scaving', () => {
                s.usehounds = 1;
              });
              html('<div class="tex6px"><br></div><p class="ulsmallselect">No</p>');
            }
            text(' ');
            if (s.usehounds === 1) {
              html('<p class="ulsmallselect">Yes</p><div class="tex6px"><br></div>');
              link('No', 'Scaving', () => {
                s.usehounds = 0;
              });
              text(' ');
            }
            text(' ');
          } else {
            html(
              '<div class="opac"> <div class="signvendor"> Use Hounds </div> <br> <p class="ulsmallused">Yes</p>' +
                ' <div class="tex6px"><br></div> <p class="ulsmallused">No</p> </div>',
            );
          }
        });
      });
      el('div', { class: 'row storybottom' }, () => {
        el('div', { class: 'vendorleft left padd80left tex17px' }, () => {
          el('strong', {}, () => {
            text('Base chance (');
            show(t.girlname, '_girlname');
            text('):');
          });
          text(' +');
          show(t.av_int, '_av_int');
          html('<br><strong>Dexterity modifier:</strong> +');
          show(t.dexbonus, '_dexbonus');
          html('<br><strong>Your defenses:</strong> -');
          show(t.defense, '_defense');
          html('<br><strong>Guardpool:</strong> ');
          if (s.useguard === 1) {
            if (s.guardpool >= 1) {
              text('-');
            }
            show(s.guardpool, '$guardpool');
          } else {
            text('0');
          }
        });
        el('div', { class: 'vendorleft ulvendor padd40right' }, () => {
          html('<br>');
          link('Catch!', 'Scaving', () => {
            s.adpos = 1;
          });
        });
      });
    }
    text(' ');
    if (s.adpos === 1) {
      text(' ');
      s.chance = t.av_int;
      text(' ');
      s.chance -= s.skillroll;
      text(' ');
      s.chance += t.dexbonus;
      text(' ');
      if (t.survival >= 60) {
        s.chance += 5;
      }
      text(' ');
      if (t.av_willpower >= 60) {
        s.chance += 5;
      }
      text(' ');
      if (t.av_willpower >= 80) {
        s.chance += 5;
      }
      text(' ');
      if (s.masterint >= 40) {
        s.chance -= 10;
        text(' ');
        t.mastint -= 10;
        text(' ');
      }
      text(' ');
      if (s.masterint >= 60) {
        s.chance -= 10;
        t.mastint -= 10;
        text(' ');
      }
      text(' ');
      s.chance -= s.guardpool;
      text(' ');
      s.chance -= t.defense;
      text(' ');
      if (t.npc.traitwarrior >= 51) {
        s.chance += 25;
      }
      text(' ');
      if (t.npc.traitbrawler >= 51) {
        s.chance += 25;
      }
      text(' ');
      t.firstchance = s.chance;
      text(' ');
      if (
        t.npc.ranged >= 40 &&
        (t.weapon === 'plasma' ||
          t.weapon === 'coil' ||
          t.meleeweapon === 'gsword' ||
          t.meleeweapon === 'gaxe' ||
          t.weapon === 'r55' ||
          t.weapon === 'rifle50' ||
          t.weapon === 'automaticrifle')
      ) {
        text(' ');
        s.chance += t.npc.ranged / 2;
        text(' ');
        t.test = t.npc.ranged / 2;
        text(' ');
      }
      text(' ');
      if (
        t.npc.melee >= 40 &&
        (t.meleeweapon === 'gsword' || t.meleeweapon === 'gaxe' || t.meleeweapon === 'powerkatana')
      ) {
        text(' ');
        s.chance += t.npc.melee / 2;
        text(' ');
        t.test2 = t.npc.melee / 2;
        text(' ');
      }
      text(' ');
      t.firstchance2 = s.chance;
      text(' ');
      if (s.chance >= 1) {
        el('div', { class: 'red' }, () => {
          text('Successful ESCAPE roll (Dice: ');
          show(s.skillroll, '$skillroll');
          text(', Result: +');
          show(s.chance, '$chance');
          text(')!');
        });
        html('<br><br>');
        t.ran = random(1, 10);
        if (s.guardpool <= 6) {
          text(' ');
          if (t.ran === 1) {
            show(t.girlname, '_girlname');
            text(" manages to slip away during the morning chores, vanishing before anyone notices she's gone.");
          }
          text(' ');
          if (t.ran === 2) {
            show(t.girlname, '_girlname');
            text(
              ' successfully creates a diversion and darts out through a half-open gate and into the streets beyond.',
            );
          }
          text(' ');
          if (t.ran === 3) {
            text('Under cover of night, ');
            show(t.girlname, '_girlname');
            text(' squeezes through a loose plank in the storage shed and disappears into the darkness.');
          }
          text(' ');
          if (t.ran === 4) {
            show(t.girlname, '_girlname');
            text(' bribes a passing merchant for a ride beneath his wagon tarp and manages to escape your household.');
          }
          text(' ');
          if (t.ran === 5) {
            text('In the break of dawn, ');
            show(t.girlname, '_girlname');
            text(' slips out through the gates, never to return.');
          }
          text(' ');
          if (t.ran === 6) {
            text('A sudden rainstorm provides perfect cover - ');
            show(t.girlname, '_girlname');
            text(' prepares a rope from the walls and quickly vanishes into the muddy streets of Redhaven.');
          }
          text(' ');
          if (t.ran === 7) {
            show(t.girlname, '_girlname');
            text(
              " steals a servant's cloak and walks straight out the front entrance, blending into the nightly crowd of Ikaanos.",
            );
          }
          text(' ');
          if (t.ran === 8) {
            text('Using a rope of knotted bedsheets, ');
            show(t.girlname, '_girlname');
            text(' lowers herself from the walls and manages to escape into Ikaanos before dawn.');
          }
          text(' ');
          if (t.ran === 9) {
            show(t.girlname, '_girlname');
            text(' creates a distraction and slips over the outer wall without raising an alarm.');
          }
          text(' ');
          if (t.ran === 10) {
            text('After days of quiet preparation, ');
            show(t.girlname, '_girlname');
            text(' executes a flawless escape - no footprints, no clues nothing but an empty room left behind.');
          }
          text(' ');
        } else {
          text(' ');
          if (t.ran === 1) {
            show(t.girlname, '_girlname');
            text(' makes a run for the courtyard during the early hours. A guard grabs ');
            if (t.sex === 0) {
              text('her');
            } else {
              text('his');
            }
            text(' sleeve, but ');
            show(t.girlname, '_girlname');
            text(' twists free and sprints through the gate before the guards can regroup.');
          }
          text(' ');
          if (t.ran === 2) {
            text('A group of guards spot ');
            show(t.girlname, '_girlname');
            text(' climbing the outer walls. They rush forward, but a loose board breaks under their weight, giving ');
            show(t.girlname, '_girlname');
            text(' just enough time to drop down the other side and escape.');
          }
          text(' ');
          if (t.ran === 3) {
            show(t.girlname, '_girlname');
            text(' is intercepted near the stable but ');
            if (t.sex === 0) {
              text('she');
            } else {
              text('he');
            }
            text(
              " ducks beneath a guard's arm, hits another in the face and slips between the horses, leaving the patrol stumbling behind.",
            );
          }
          text(' ');
          if (t.ran === 4) {
            text('A group of guards blocks the hallway but ');
            show(t.girlname, '_girlname');
            text(" shoves a crate into the guards' path and darts around it before anyone can stop ");
            if (t.sex === 0) {
              text('her');
            } else {
              text('him');
            }
            text('.');
          }
          text(' ');
          if (t.ran === 5) {
            text('The patrol gives chase across the garden, nearly catching ');
            show(t.girlname, '_girlname');
            text(' at the great old oak. ');
            show(t.girlname, '_girlname');
            text(' forces a way through the thick shrubs while hitting the guards with a stolen sword, giving ');
            if (t.sex === 0) {
              text('her');
            } else {
              text('him');
            }
            text(' just enough time to escape.');
          }
          text(' ');
          if (t.ran === 6) {
            text('Two guards chase ');
            show(t.girlname, '_girlname');
            text(
              ' toward the back gate. A quick flurry of shots from a stolen handgun forces them to take cover, letting ',
            );
            show(t.girlname, '_girlname');
            text(' slip past and out of reach.');
          }
          text(' ');
          if (t.ran === 7) {
            text('A guard manages to grab ');
            show(t.girlnames, '_girlnames');
            text(' arm but ');
            if (t.sex === 0) {
              text('she');
            } else {
              text('he');
            }
            text(' pulls free and knocks over a lantern stand, creating enough confusion and damage to escape.');
          }
          text(' ');
          if (t.ran === 8) {
            text('Cornered near one of the towers, ');
            show(t.girlname, '_girlname');
            text(
              " yanks down a large tarp that tangles the guards' footing, causing them to fall down into the courtyard, giving ",
            );
            if (t.sex === 0) {
              text('her');
            } else {
              text('him');
            }
            text(' enough time to lower a rope and escape out into the shadowy parts of Redhaven.');
          }
          text(' ');
          if (t.ran === 9) {
            show(t.girlname, '_girlname');
            text(' sprints along the upper walkway with guards close behind. ');
            if (t.sex === 0) {
              text('She');
            } else {
              text('He');
            }
            text(
              ' pushes a loose beam aside that successfully blocks the path and injures the guards, buying the few seconds needed to get outside.',
            );
          }
          text(' ');
          if (t.ran === 10) {
            text('A group of guards try to surround ');
            show(t.girlname, '_girlname');
            text(
              ' at the main entrace. A sudden flurry of bullets from a stolen rifle force the guards to take cover, giving ',
            );
            show(t.girlname, '_girlname');
            text(' enough time to bolt out into Redhaven and disappear.');
          }
          text(' ');
        }
        html('<br><br><br>');
        el('div', { class: 'blink_me' }, () => {
          el('center', {}, () => {
            el('div', { class: 'uppernocut' }, () => {
              el('strong', {}, () => {
                show(t.girlname, '_girlname');
                text(' has been removed from your household!');
              });
            });
          });
        });
        if (t.girlid === 11 && s.quest_aria <= 12) {
          html(
            '<br><br><center> <strong>QUESTS FAILED!<br><em>(Slavemasters of Raana)<br>(New World Order)</em>' +
              '</strong> </center>',
          );
        }
        text(' ');
        if (s.slesc === 3) {
          text(' ');
          t.clearslot = t.npc.actnpc;
          text(' ');
          t.clearslot += 1;
          text(' ');
          include('ClearSlot');
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.chance <= 0) {
        if (s.ver >= 10830) {
          text(' ');
          delete s.escapeevent;
          text(' ');
          s.eventroll66 = 99;
          text(' ');
          t.npc.health -= 10;
          text(' ');
          t.npc.defcount += 10;
          text(' ');
          t.npc.afraid += 6;
          text(' ');
        }
        t.ran = random(1, 5);
        el('div', { class: 'green' }, () => {
          text('Failed ESCAPE roll (Dice: ');
          show(s.skillroll, '$skillroll');
          text(', Result: ');
          show(s.chance, '$chance');
          text(')!');
        });
        html('<br><br> You managed to catch ');
        show(t.girlname, '_girlname');
        text(' as ');
        if (t.npc.sex === 0) {
          text('she');
        } else {
          text('he');
        }
        text(' was ');
        if (t.ran === 1) {
          text('trying to bolt out through the door.');
        }
        text(' ');
        if (t.ran === 2) {
          text('climbing your walls, trying to get out through the guard tower.');
        }
        text(' ');
        if (t.ran === 3) {
          text('hiding underneath the old oak tree out in your yard.');
        }
        text(' ');
        if (t.ran === 4) {
          text('trying to sneak out through the door.');
        }
        text(' ');
        if (t.ran === 5) {
          text('trying to leave the main building and sneaking through your yard.');
        }
        t.escgood = true;
        html('<br><br>');
        if (t.npc.sex === 0) {
          text('Her');
        } else {
          text('His');
        }
        html(
          ' <strong>Health (-10)</strong>, <strong>Defiance (+10)</strong> and <strong>Fear (+6)</strong>' +
            ' have been modified! ',
        );
        t.npc.health -= 10;
        text(' ');
        t.npc.defcount += 10;
        text(' ');
        t.npc.afraid += 6;
        text(' ');
        s.health -= 10;
        text(' ');
        s.defcount += 10;
        text(' ');
        s.afraid += 6;
        text(' ');
        if (t.girlid === 1) {
          html('<br><br>');
          t.ran = random(1, 4);
          el('strong', {}, () => {
            show(t.girlname, '_girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (t.ran === 1) {
              text('Please. I don’t know what I was thinking. I just… miss my old life, okay?');
            }
            text(' ');
            if (t.ran === 2) {
              text('(Almost incoherent whisperings) Mr. Robert… Where are you when I need you?');
            }
            text(' ');
            if (t.ran === 3) {
              text("Please, I… I'll never do it again. Okay!");
            }
            text(' ');
            if (t.ran === 4) {
              text('Please, show mercy. I didn’t… I don’t know what I was thinking.');
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
        if (t.girlid === 11) {
          html('<br><br>');
          t.ran = random(1, 4);
          el('strong', {}, () => {
            show(t.girlname, '_girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (t.ran === 1) {
              text('You can never smother the rebellion I have inside me! You hear?');
            }
            text(' ');
            if (t.ran === 2) {
              text("You'll get your sentence one day. I swear on it.");
            }
            text(' ');
            if (t.ran === 3) {
              text('Fucking just let me go, okay? I have a mission.');
            }
            text(' ');
            if (t.ran === 4) {
              text('(Cough)… L… Long… Long live the rebellion!');
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (t.av_str >= 40 && t.av_melee >= 40) {
        t.randey2 = random(1, 2);
        if (t.av_melee >= 70) {
          text(' ');
          t.randey2 += 1;
          text(' ');
          t.mel = 1;
          text(' ');
        }
        if (
          t.weapon === 'plasma' ||
          t.weapon === 'coil' ||
          t.meleeweapon === 'gsword' ||
          t.meleeweapon === 'gaxe' ||
          t.weapon === 'r55' ||
          t.weapon === 'rifle50' ||
          t.weapon === 'automaticrifle'
        ) {
          text(' ');
          t.randey2 += 1;
          text(' ');
          t.plas = 1;
          text(' ');
        }
        if (t.weapon !== 'none' && t.av_ranged >= 50) {
          text(' ');
          t.rang = 1;
          text(' ');
        }
        html('<br><br>');
        for (t.guard of values(s.npc)) {
          text(' ');
          t.randey1 = random(1, 15);
          text(' ');
          t.bguard = random(1, 15);
          text(' ');
          if (t.plas === 1) {
            t.bguard += 8;
          }
          text(' ');
          if (t.mel === 1) {
            t.bguard += 2;
          }
          text(' ');
          if (t.rang === 1) {
            t.bguard += 7;
          }
          text(' ');
          if (t.randey2 >= 1 && (t.guard.dayblock === 16 || t.guard.dayblock === 17)) {
            text(' ');
            if (t.randey1 <= 9) {
              text(' ');
              if (t.guard.armorwear === 'hulc' || t.guard.armorwear === 'duraplate' || t.guard.armorwear === 'wega') {
                t.bguard -= 10;
              }
              text(' ');
              if (t.guard.armorwear === 'combat' || t.guard.armorwear === 'weave' || t.guard.armorwear === 'stealth') {
                t.bguard -= 5;
              }
              text(' ');
              if (t.bguard < 1) {
                t.bguard = 1;
              }
              text(' Your guard ');
              show(t.guard.girlnames, '_guard.girlnames');
              text(' ');
              el('strong', {}, () => {
                text('Health (-');
                show(t.bguard, '_bguard');
                text(')');
              });
              text(' has decreased!');
              t.guard.health -= t.bguard;
              html('<br>');
              t.randey2 -= 1;
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
  }
  text('  ');
  if (s.scaving === 75) {
    text(
      ' Kahill outpost – also known as "Hunter\'s Retreat", is one of the largest towns in this area, featuring a well-supplied general store and a small tavern that offers food and lodgings.  ',
    );
    s.pic = 28;
    text(' ');
  }
  text(' ');
  if (s.scaving === 76) {
    text(' ');
    s.pic = 29;
    text(' ');
    s.tavernroom = 2;
    text(' ');
    if (s.action === 0) {
      text(
        ' You enter "The Goat\'s Toe" – an inconspicuous tavern that offers cold beer and simple beds to hunters and adventurers that pass through this area. ',
      );
      if (s.masteradmin >= 60) {
        html('<br><br>');
        if (s.gritterm === undefined) {
          text(' ');
          s.gritterm = random(1, 8);
          text(' ');
          s.grittermdur = 1;
          text(' ');
          if (s.gritterm === 1) {
            s.gritteramount = either(100, 150, 200, 250, 300, 400, 500);
          }
          text(' ');
          if (s.gritterm === 2) {
            s.gritteramount = either(120, 75, 50, 85, 60, 40, 50, 100, 140);
          }
          text(' ');
          if (s.gritterm === 3) {
            s.gritteramount = either(200, 150, 300, 500, 1200, 1000);
          }
          text(' ');
          if (s.gritterm === 4) {
            s.gritteramount = either(20, 30, 25, 50, 22, 30);
          }
          text(' ');
          if (s.gritterm === 5) {
            s.gritteramount = either(400, 450, 600, 350, 300, 400, 500);
          }
          text(' ');
          if (s.gritterm === 6) {
            s.gritteramount = either(200, 350, 200, 250, 300, 400, 500);
          }
          text(' ');
          if (s.gritterm === 7) {
            s.gritteramount = either(200, 250, 200, 250, 300, 400, 500);
          }
          text(' ');
          if (s.gritterm === 8) {
            s.gritteramount = either(200, 150, 200, 150, 200, 300, 400);
          }
          text(' ');
          s.grittermerch = either(
            'John Snowe',
            'Malcom Fitta',
            'Taneus Guild',
            'Dravenhart Guild',
            'Arkwell Merchant House',
            'Ravencroft Corporation',
            'Tancred Vanderholt',
            'Telsam Sacamano',
            'House Virelli',
            'Richard Vandalay',
            'House Blackmere',
            'Johan Simonsson',
            'Roger Cyker',
            'Local Guild',
            'Ashborne Traders',
            "Luke's Empire",
            'George de la Rocha',
          );
          text(' ');
        }
        html('<div class="green">Successful Business competence checker!</div><br>');
        if (s.gritterm === 1) {
          html(' <strong>Pelts</strong> are ');
        } else if (s.gritterm === 2) {
          html(' <strong>30-06 Rifles</strong> are ');
        } else if (s.gritterm === 3) {
          html(' <strong>Food rations</strong> are ');
        } else if (s.gritterm === 4) {
          html(' <strong>.50 cal Rifles</strong> are ');
        } else if (s.gritterm === 5) {
          html(' <strong>30-06 ammunition</strong> is ');
        } else if (s.gritterm === 6) {
          html(' <strong>Ropes</strong> are ');
        } else if (s.gritterm === 7) {
          html(' <strong>.50 cal ammunition</strong> is ');
        } else if (s.gritterm === 8) {
          html(' <strong>Wine</strong> is ');
        }
        text(
          "currently in high demand at Gritter's Cove, a settlement farther upstream. Selling that type of goods there would yield a noticeable profit. ",
        );
      }
      text(' ');
      s.action = 1;
      text(' ');
    }
    text(' ');
    if (s.action === 2) {
      html(
        ' You ask the tavern keeper, Johnny Doka, about Kahill outpost and its history. <br><br><strong>' +
          'Johnny:</strong> <em>' +
          "Ya, there's much to say about this place. I got here as a youngling, about 15 or so, together with a girl I was a lovin' with. Things went sour and I met another lassie whose father owned this tavern. Both the lassie and her dad are now dead. So… Here I am. Fate, I guess. <br>" +
          '<br>' +
          " Anyway. Kahill was no different 40 years ago. It's always been \"The Mouth of Celior\". I'd more call it \"The Asshole of Celior\" though (laughter). No. Just kidding. I actually love my town. It has everything you need. A good store, sleeping quarters and decent people. It was actually established before The Great Severance from what I've heard. At first it was this science outpost with researches and high-tech stuff. Not much remains from that time now, though. I'd probably say the modern Kahill came into existence during The Dark Ages, some 150 years ago. Caterin' to hunters and scavvies. Yeah, we got scavengers too. Lots of old ruins and lost cities are said to be hidden in Celior. <br>" +
          '<br>' +
          " Alright. What's more to tell. Oh. Luke is a great fellow, the general store owner. Talk to him about ropes, ammo and other stuff you might need.  <br>" +
          '<br>' +
          " There's also a lot of people around here who might need help from a professional hunting party. Just ask around for jobs and you might be lucky. </em>" +
          ' ',
      );
    }
    text(' ');
    if (s.action === 3) {
      text(' ');
      if (s.quest_dung === undefined) {
        text(' ');
        s.quest_dung = 0;
        text(' ');
        s.quest_baddy = 0;
        text(' ');
        s.quest_kah = 0;
        text(' ');
        s.quest_missing = 0;
        text(' ');
      }
      text(' ');
      if (s.event === 0) {
        html(" These jobs are currently available at The Goat's Toe. <br><br>");
        el('div', { class: 'row' }, () => {
          el('div', { class: 'vendorleft' }, () => {
            if (s.quest_mai >= 10) {
              text(' ');
              if (s.quest_dung === 0) {
                el('div', { class: 'ulvendor' }, () => {
                  link('Dung collector', 'ScavOut', () => {
                    s.event = 1;
                  });
                });
                html('<br>');
              }
              text(' ');
              if (s.ownbanedung >= 2 && s.quest_dung === 1) {
                el('div', { class: 'ulvendor' }, () => {
                  link('Hand in dung', 'ScavOut', () => {
                    s.event = 1;
                    s.quest_dung = 3;
                  });
                });
                html('<br>');
              }
              text(' ');
              if (s.quest_dung >= 1 && s.ownbanedung <= 1) {
                html('<p class="ulvendorown">Dung collector</p><strong>Active!</strong><br><br>');
              }
              text(' ');
              if (s.quest_dung <= -1) {
                html('<p class="ulvendorown">Dung collector</p><br>');
              }
              text(' ');
            }
            text(' ');
            if (s.quest_baddy === 0) {
              el('div', { class: 'ulvendor' }, () => {
                link('The mother', 'ScavOut', () => {
                  s.event = 2;
                });
              });
              html('<br>');
            }
            text(' ');
            if (s.quest_baddy === 2) {
              el('div', { class: 'ulvendor' }, () => {
                link('Claim reward!', 'ScavOut', () => {
                  s.event = 2;
                });
              });
              html('<br>');
            }
            text(' ');
            if (s.quest_kah === 0) {
              el('div', { class: 'ulvendor' }, () => {
                link('Bounty', 'ScavOut', () => {
                  s.event = 3;
                });
              });
              html('<br>');
            }
            text(' ');
            if (s.quest_kah === 2) {
              el('div', { class: 'ulvendor' }, () => {
                link('Claim bounty!', 'ScavOut', () => {
                  s.event = 3;
                });
              });
              html('<br>');
            }
          });
          html('<div class="vendorleft"> </div>');
        });
      }
      text(' ');
      if (s.event === 1) {
        text(' ');
        if (s.quest_dung === 0) {
          html(
            ' <strong>Tradesman:</strong> <em>' +
              "Yeah, I'm willing to pay top dollars for a couple of batches of baneclaw dung. $300 apiece. Just bring them back here when you have at least two (x2) units, okay? </em>" +
              '<br><br><br><div class="blink_me center"> <strong>TASK STARTED</strong><br> <em>Dung collector</em>' +
              ' </div>',
          );
          s.quest_dung = 1;
        }
        text(' ');
        if (s.quest_dung >= 3) {
          html(
            '<center> <div class="blink_me green"> <strong>TASK COMPLETED!</strong><br> <em>Dung collector</em>' +
              ' </div> </center><br><br><strong>Tradesman:</strong> <em>' +
              "Here's your cash! Great job. I'm sending this back to Lake City. I might need more in a couple of days. Check back soon, okay?</em>" +
              '<br><br>',
          );
          t.rewa = s.ownbanedung * 300;
          s.ownbanedung = 0;
          s.cash += t.rewa;
          el('strong', {}, () => {
            show(t.rewa, '_rewa');
            text(' dollars added to Inventory!');
          });
          text(' ');
          s.quest_dung = -1;
          text(' ');
        }
        text('  ');
      }
      text(' ');
      if (s.event === 2) {
        text(' ');
        t.mag = true;
        text(' ');
        if (s.quest_baddy <= 0) {
          html(
            ' <strong>Magistrate:</strong> <em>' +
              "We've had a couple of hunters that tried to help us some months ago but they failed. Miserably. And Fort Biji won't send any troops here. We're basically an independent kingdom, forced to solve our own problems. <br>" +
              '<br>' +
              " There's a beast roaming around, an overgrown baneclaw. An old mother, apparently, who's terrorizing the local hunters and tradesmen in this area. I'm willing to pay you good cash, $5,000, if you help Kahill with this problem. </em>" +
              '<br><br>',
          );
          el('center', {}, () => {
            el('div', { class: 'blink_me' }, () => {
              html('<strong>TASK STARTED</strong><br><em>The Mother</em><br><br> New POI added (Silfren woods)! ');
              s.missiontake = true;
            });
          });
          s.quest_baddy = 1;
        }
        text(' ');
        if (s.quest_baddy === 2) {
          el('center', {}, () => {
            el('div', { class: 'blink_me' }, () => {
              html('<strong>TASK COMPLETED!</strong><br><em>The Mother</em>');
              s.complete = true;
            });
          });
          html(
            '<br><br><strong>Magistrate:</strong> <em>' +
              "Wonderful! I didn’t think you had it in you, boy. You've rid our kingdom from a great menace. Here's your reward.</em>" +
              '<br><br><strong>5,000 dollars added to Inventory!</strong> ',
          );
          s.cash += 5000;
          text(' ');
          s.quest_baddy = 3;
          text(' ');
        }
        text('  ');
      }
      text(' ');
      if (s.event === 3) {
        text(' ');
        t.mag = true;
        text(' ');
        if (s.quest_kah === 0) {
          html(
            ' <strong>Magistrate:</strong> <em>' +
              "We're having some issues with a heavily armed female ex-arena champion who's terrorizing the area. She was rejected from Luke's Empire a while ago and mortally wounded two of our militiamen while they were trying to arrest her.  <br>" +
              '<br>' +
              " We don’t want her alive. Either kill or enslave the bitch. You'll get $1,200 once the problem has been dealt with. But watch your step! She carries one of those expensive .50 caliber hunting rifles.</em>" +
              '<br><br><br><div class="blink_me center"> <strong>TASK STARTED</strong><br> <em>' +
              'The Arena Champion</em> <br><br> New POI added (Kahill outpost)! </div>',
          );
          s.quest_kah = 1;
        }
        text(' ');
        if (s.quest_kah >= 2) {
          html(
            '<center> <div class="blink_me green"> <strong>TASK COMPLETED!</strong><br> <em>' +
              'The Arena Champion</em> </div> </center><br><br><strong>Magistrate:</strong> <em>' +
              "Here's your cash, Sir! And thank you. If our current militia didn’t consist of a modest six men, this problem wouldn't have existed. It's wonderful knowing there are still real heroes walking on the surface of Raana.</em>" +
              '<br><br>',
          );
          s.cash += 1200;
          html('<strong>1,200 dollars added to Inventory!</strong> ');
          s.quest_kah = -1;
          text(' ');
        }
        text('  ');
      }
      text('  ');
    }
    text(' ');
    if (s.action === 6) {
      text(' ');
      if (s.weatherroll <= 1) {
        text(
          " Today's special is a hot, spicy stew made from Silfren chili peppers. It's traditional to serve this meal on really rainy days. ",
        );
      } else if (s.weatherroll === 2) {
        text(" Today's special is a well-salted porridge stuffed with dried fruit. ");
      } else if (s.weatherroll === 3) {
        text(' Today\'s food consists grilled leeks, potatoes and a spicy piece if locally "produced" venison. ');
      } else if (s.weatherroll === 6) {
        text(
          " Today's meal is a hearty stew with noodles, tomatoes and grilled cheese, with a loaf of bread on the side.  ",
        );
      } else {
        text(
          " Today's guests are served a traditional Kahill meal – roasted faun fish with grilled onions and a cold sauce on the side. ",
        );
      }
      html('<br><br><strong>Your hunger has decreased!</strong> ');
    }
    text(' ');
    if (s.action === 5) {
      text(
        " You're served a big jug of locally produced ale. It's noticeably strong – even if a dominant tone of black currant does a good job hiding the taste of alcohol. ",
      );
      s.drunk += 1;
      text(' ');
    }
    text(' ');
    if (s.action === 7) {
      text(' ');
      t.guests = 1;
      text(' ');
      t.guests += s.followers;
      text(' ');
      t.price = 0;
      text(' ');
      t.price2 = 0;
      text(' ');
      t.price += 3;
      text(' ');
      t.price2 += 8;
      text(' ');
      if (s.followers >= 1) {
        t.price *= s.followers;
        t.price2 *= s.followers;
      }
      html(
        ' You ask Johnny about a room for the night. <br><br><strong>Johnny:</strong> <em>' +
          'Sure! What kind of room are you looking for?</em><br><br><br><br>',
      );
      el('div', { class: 'row ulvendor' }, () => {
        el('div', { class: 'vendorleft' }, () => {
          if (s.action2 !== 1) {
            text(' ');
            if (s.cash >= t.price) {
              link('Simple', 'ScavOut', () => {
                s.action2 = 1;
                s.cash -= t.price;
                s.removebutt = true;
              });
            } else {
              html('<p class="ulvendorown">Simple</p>');
            }
            text(' ');
          } else {
            html('<p class="ulvendoriown">Simple</p>');
          }
          html('  <strong>Total price:</strong> $');
          show(t.price, '_price');
        });
        el('div', { class: 'vendorleft' }, () => {
          if (s.action2 !== 2) {
            text(' ');
            if (s.cash >= t.price) {
              link(
                () => show('The Suite', '"The Suite"'),
                'ScavOut',
                () => {
                  s.action2 = 2;
                  s.cash -= t.price;
                  s.removebutt = true;
                },
              );
            } else {
              html('<p class="ulvendorown">"The Suite" </p>');
            }
            text(' ');
          } else {
            html('<p class="ulvendoriown">"The Suite"</p>');
          }
          html('  <strong>Total price:</strong> $');
          show(t.price2, '_price2');
        });
      });
      el('div', { class: 'storybottom tex18px' }, () => {
        el('center', {}, () => {
          html('<strong>GUESTS</strong><br>');
          show(t.guests, '_guests');
        });
      });
    }
    text(' ');
  }
  text(' ');
  if (s.scaving === 77) {
    text(' ');
    s.passa = passage();
    text(' ');
    s.pic = 30;
    text(' ');
    t.ran = random(1, 4);
    text(' ');
    if (s.action === 0) {
      text(
        ' You enter the general store of Kahill outpost – which also serves as the main "hangout" for the town\'s restless clientele.  ',
      );
      if (t.ran === 1) {
        text(
          "Right now, the porch is used by a group of teenage kids that are busy talking, laughing and dropping odd comments about the outpost's recent arrivals. ",
        );
        if (s.credit >= 15000 || s.quest_baddy >= 2) {
          text(
            'They turn silent in your presence, however, obviously bright enough to show respect for the right people.',
          );
        }
      }
      text(' ');
      if (t.ran === 2) {
        text(
          'Two elderly men are currently sitting on the porch, casually drinking ale and smoking from handcrafted pipes.',
        );
      }
      text(' ');
      if (t.ran === 3) {
        text('Right now, two children are using the porch for a game of marbles.');
      }
      text(' ');
      if (t.ran === 4) {
        text(
          "The building's porch is currently used by a lonely teenage girl. She's busy sketching an astonishing coal drawing over Kahill's surroundings. ",
        );
      }
      html(
        '<br><br>' +
          " Luke's Empire is also an important hub for the trade between Prometheus and Ikaanos. A well-off adventurer can always find a buyer for his acquired merchandise at this location. ",
      );
      s.action = 1;
      text(' ');
    }
    text(' ');
    if (s.action === 2) {
      text(' ');
      include('TodayAmmo');
      text(' ');
    }
    text(' ');
    if (s.action === 3) {
      text(' ');
      include('NewSell');
      text('\t ');
    }
    text(' ');
    if (s.action === 5) {
      el('div', { class: 'storybox' }, () => {
        el('div', { class: 'row' }, () => {
          el('div', { class: 'resholder lightholder' }, () => {
            action(
              () => {
                image(s.imgpath + '/Stuff/tendstimbutt.png');
              },
              () => {
                text(' \t');
                goto('ScavOut');
                text(' \t');
                s.event = 10;
                text(' ');
              },
            );
          });
          el('div', { class: 'resholder lighthover' }, () => {
            action(
              () => {
                image(s.imgpath + '/Stuff/ropebutt.png');
              },
              () => {
                text(' \t');
                goto('ScavOut');
                text(' \t');
                s.event = 13;
                text(' ');
              },
            );
          });
          el('div', { class: 'resholder' }, () => {
            action(
              () => {
                image(s.imgpath + '/Weapons/50cbutt.png');
              },
              () => {
                text(' \t');
                goto('ScavOut');
                text(' \t');
                s.event = 32;
                text(' ');
              },
            );
          });
          el('div', { class: 'resholder lighthover' }, () => {
            action(
              () => {
                image(s.imgpath + '/Weapons/spearbutt.png');
              },
              () => {
                text(' \t');
                goto('ScavOut');
                text(' \t');
                s.event = 36;
                text(' ');
              },
            );
          });
        });
      });
    }
    text(' ');
  }
  text(' ');
  if (s.scaving === 78) {
    text(' ');
    if (s.adpos === 0) {
      text(' ');
      s.pic = 31;
      html(
        " You're looking at an abandoned farmstead. According to Lt. Heyes' coordinates, this is the location of the old research facility currently used by Amir Hasan. <br>" +
          '<br>',
      );
      if (s.amirloot === undefined && t.genmerc !== undefined) {
        text(' ');
        el('strong', {}, () => {
          show(t.genmerc, '_genmerc');
          text(':');
        });
        html(
          ' <em>' +
            "I guess the dungah moss became a little too much for this poor farmer. We're lookin' for a research facility? Maybe a witch had an herb house here or something. </em>" +
            ' ',
        );
      }
      text(' ');
      s.amirloot = 0;
      text(' ');
      s.amirloot2 = 0;
      text(' ');
      s.amirloot3 = 0;
      text(' ');
      s.amirloot4 = 0;
      text('  ');
      s.amirloot5 = 0;
      text('  ');
    }
    text(' ');
    if (s.adpos === 1) {
      text(' ');
      s.pic = 32;
      text(' ');
      if (s.quest_ai <= 10) {
        text(' ');
        include('DiceRolls');
        text(' ');
        t.int = true;
        text(' ');
        s.chance = s.masterint;
        text(' ');
        s.chance += s.followers;
        text(' ');
        s.chance -= s.skillroll;
        text(' ');
        addmins(6);
        text(' ');
        s.daycount += 1;
        html(
          " You decide to search the desolated buildings for an entrance or any other signs that could lead you to Amir's whereabouts. <br>" +
            '<br>',
        );
        if (s.chance >= 1) {
          text(' ');
          include('Success');
          html(
            '<br><br>' +
              " After investigating one of the outhouses, sporting a roof that has more or less completely collapsed, you find a barely visible staircase that leads down to something that doesn’t fit the scenery of a primitive farmer's abode.  <br>" +
              '<br> A steel door, covered in moss, equipped with a glowing keypad. ',
          );
          s.quest_ai = 11;
          text(' ');
          t.stop = true;
          text(' ');
        }
        text(' ');
        if (s.chance <= 0) {
          text(' ');
          include('Fail');
          html('<br><br> Unfortunately, you fail to find anything of interest. ');
        }
        text(' ');
      }
      text(' ');
      if (s.quest_ai === 11 && t.stop !== true) {
        text(" You're standing in one of the outhouses – the high-tech security door is just a couple of steps away. ");
        s.pic = 33;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 3) {
      text('  ');
      if (s.open !== true) {
        t.inspectdoor = true;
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
              if (s.string1 === 2 && s.string2 === 4 && s.string3 === 7 && s.string4 === 1) {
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
      text('  ');
    }
    text(' ');
    if (s.adpos === 4) {
      text(' ');
      s.pic = 34;
      text(' ');
      include('DiceRolls');
      text(' ');
      s.chance = s.masterint;
      text(' ');
      s.chance -= s.skillroll;
      text(' ');
      t.int = true;
      text(' ');
      s.thump = true;
      html(
        ' You step through the security door and enter a long, subterranean tunnel. The design is very pre-severance with dura-enhanced concrete walls, ever-glowing nanite lamps and a deep, humming sound coming from below. <br>' +
          "<br> There's a door to your right. <br><br> The main tunnel continues forward.  ",
      );
      if (t.genmerc !== undefined && s.amirloot === 0) {
        html('<br><br>');
        el('strong', {}, () => {
          show(t.genmerc, '_genmerc');
          text(':');
        });
        html(' <em>Shit. Didn’t expect this.</em>  ');
      }
      text(' ');
      if (s.chance >= 1 && s.amirloot === 0) {
        html('<br><br>');
        include('Success');
        html("<br><br> You're certain you heard footsteps somewhere deeper inside the facility! ");
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 5) {
      text(' ');
      s.pic = 35;
      html(" You're standing inside a small room, covered in debris and other left-over materials. <br><br>");
      if (s.amirloot === 0) {
        text(
          ' There are also some very interesting pieces of loot in here – mostly electronic boards and other strange devices. ',
        );
      }
      text(' ');
      if (s.amirloot === 1) {
        html(
          ' <strong>x12 c-boards added to Inventory!</strong><br><strong>' +
            'x1 H.U.L.C. armor part added to Inventory!</strong><br>',
        );
        s.cboards += 12;
        s.ownhulcparts += 1;
        delete s.amirloot;
        s.take = 1;
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 6) {
      text(' ');
      s.pic = 36;
      text(
        ' You continue through the tunnel until it ends at a closed steel door. The lock is of a simpler kind which doesn’t require any hacking attempts.  ',
      );
    }
    text(' ');
    if (s.adpos === 7) {
      text(' ');
      s.pic = 37;
      text(' ');
      s.dooropen1 = true;
      text(' ');
      s.a556fire = true;
      html(
        ' The door is not even locked. You step inside a large, partially water-filled basin, measuring at least 80 feet in length. <br>' +
          '<br>' +
          " You're able to view the room for only a second before you and your crew become engulfed by a swarm of bullets!  ",
      );
    }
    text(' ');
    if (s.adpos === 8) {
      text(' ');
      s.pic = 38;
      html(' The smoke has barely settled. You can continue through the basin into an adjacent room.  <br><br>');
      if (s.amirloot2 === 0) {
        html(
          " There's also an ancient poster hanging on the wall a couple of yards away. It looks valuable. <br>" +
            '<br>',
        );
        if (t.genmerc !== undefined) {
          text(' ');
          el('strong', {}, () => {
            show(t.genmerc, '_genmerc');
            text(':');
          });
          html(' <em>I hope that was all of them.</em> ');
          if (t.budhere === true && t.genmerc !== 'Bud') {
            html("<br><br><strong>Bud:</strong> <em>Sec Team. We got em'. The Budmeister's in the house!</em> ");
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.amirloot2 === 1) {
        html(' <strong>x1 Artifact (Uncommon) added to Inventory!</strong><br>');
        s.ownartifact2 += 1;
        delete s.amirloot2;
        s.take = 1;
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 9) {
      text(' ');
      include('DiceRolls');
      text(' ');
      s.chance = s.masterint;
      text(' ');
      s.chance -= s.skillroll;
      text(' ');
      t.int = true;
      text(' ');
      s.adpos3 = 0;
      text(' ');
      s.pic = 39;
      html(
        ' You walk through a short passage and enter an ancient, high-tech control chamber with many adjacent doors and smaller rooms. This must be the heart of the underground research facility. <br>' +
          '<br>' +
          " You're almost surprised by seeing Amir standing in one of the alcoves, his hands raised in the air, with a mixed expression of apology and irritation. ",
      );
      if (s.chance >= 1) {
        html('<br><br>');
        include('Success');
        html('<br><br> You spot the hilt of a large automatic pistol lying half-hidden on a nearby desk.  ');
      }
      html(
        '<br><br><strong>Amir:</strong> <em>' +
          "W… What are you doing here? Fuck. I knew it. Okay, you don’t understand. Let me explain. I swear, in the name of God, there's more to it than what you might think.</em>" +
          ' ',
      );
    }
    text(' ');
    if (s.adpos === 10) {
      text(' ');
      s.pic = 40;
      html(
        ' <strong>You:</strong> <em>' +
          "Was it you that hired those assassins at Stokke Hills? And what the fuck is this place? I'll give you 30 seconds to explain yourself.</em>" +
          '<br><br><strong>Amir:</strong> ',
      );
      el('em', {}, () => {
        html(
          "Listen. Okay. I only did what I did to protect my daughter. My family. She's the only thing I have left. The only thing that's keeping me sane. You don’t understand. You don’t have the… background to properly grasp what's going on behind the façades of that place where I live. <br>" +
            "<br> There's a storm coming. A great upheaval that will overthrow everything. Call it an uprising. ",
        );
        if (s.quest_aria >= 25 && s.quest_aria <= 98) {
          text("And I'm not talking about our new Chancellor. ");
          if (t.ariahere === true) {
            text('(looks nervously on Aria)');
          }
          text(' This is something else.');
        }
        html(
          " A change! A change that goes deeper than mere politics. I intend to stand in the center of that hurricane. You can join me if you want to. Just let me go and I'll promise you a place among the 'enlightened' nobility once the shift has been made.  <br>" +
            '<br>' +
            " What we're doing here is building a new type of weapon. A weapon that'll not only secure the prosperity of Ikaanos and the death of our enemies. With it, we can harness this planet and finally make humans its Masters. ",
        );
      });
      text(' ');
      if (t.ariahere === true && t.ariawill >= 20 && s.faction.ikaanos.state <= 1 && s.quest_aria <= 98) {
        html('<br><br><strong>Aria:</strong> ');
        el('em', {}, () => {
          text(
            "Mr. Hasan… You're right. There's an uprising coming. A rebellion. I'm not sure it's exactly what you have in mind, however. … It's your call, Mr. ",
          );
          show(s.pcLastName, '$pcLastName');
          text('.');
        });
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 11) {
      text(' ');
      s.pic = 41;
      html(
        ' <strong>You:</strong> <em>' +
          'One can never have too many allies. A dead man is of no use to us. Go! Don’t set your foot in Ikaanos until you have something for me. Okay? This place has been officially claimed by The Republic.</em>' +
          '<br><br><strong>Amir:</strong> <em>' +
          "Thank you. You've made the right choice. Oh, no, I will not. The SGPD is on my tail. I have powerful supporters in Prometheus. I'll head there and prepare everything. Wait for me. I'm gonna need strong men like you on my side once the uprising starts. <br>" +
          '<br>' +
          ' Oh, and for your own safety – don’t touch anything down here, okay? Just leave the way you came. </em>',
      );
      s.amirfriend = 1;
      html('<br><br>');
      if (s.adpos3 === 0) {
        text(
          ' Amir has left a large batch of papers and heavy binders in one of the alcoves. It looks like data sheets and blueprints of a scientific nature. ',
        );
      } else {
        html('<div class="blink_me"> <strong>Evidence collected!</strong> </div><br>');
        include('Journal');
        html('<br><br> You also spot a strange-looking gate blocking one of the alcoves. ');
      }
      text(' ');
      s.quest_ai = 12;
      text(' ');
    }
    text(' ');
    if (s.adpos === 12) {
      text(' ');
      s.pic = 42;
      text(' ');
      if (s.adpos3 === 0) {
        s.a556fire = true;
      }
      html(
        " You raise one of your firearms and shoot Amir right in the chest. He's dead within five seconds, falling to the floor with an expression of shock and disbelief.  <br>" +
          '<br> Your mission to track down and deal with Amir has been completed. <br><br>',
      );
      if (s.adpos3 === 0) {
        text(
          ' Your target has also left a large batch of papers and heavy binders in one of the alcoves. It looks like data sheets and blueprints of a scientific nature. ',
        );
      } else {
        html(
          '<div class="blink_me"> <strong>Evidence collected!</strong> </div><br><br>' +
            ' You also spot a strange-looking gate blocking one of the alcoves. ',
        );
      }
      text(' ');
      s.quest_ai = 13;
      text(' ');
    }
    text(' ');
    if (s.adpos === 13) {
      text(' ');
      s.pic = 43;
      text(' ');
      s.gateopen = true;
      text(' ');
      s.monstergrowl = true;
      html(
        ' You decide to open the gate through an adjacent panel.  <br><br>' +
          " Its interior is as shocking as it is strange. Further inside the newly-revealed room, you see a large creature, alive and breathing, standing idly with completely empty eyes. It doesn’t seem to care that you've just opened its lair. <br>" +
          '<br> On its head is some form of device with blinking lights. ',
      );
    }
    text(' ');
    if (s.adpos === 14) {
      text(' ');
      s.pic = 41;
      html(
        ' The terrible creature is no more, lying completely destroyed in front of you. <br><br>' +
          ' Your <strong>WILLPOWER (+2)</strong> has increased! ',
      );
      s.missiontake = true;
      s.masterwill += 2;
      html(
        '<br><br>' +
          " There's nothing more of interest in the adjacent alcoves, other than laboratory equipment, heavy computing machinery and thick cables. <br>" +
          '<br>',
      );
      if (t.genmerc !== undefined) {
        text(' ');
        el('strong', {}, () => {
          show(t.genmerc, '_genmerc');
          text(':');
        });
        html(' <em>Did you see how that thing fought? It was like facing a human enemy. </em> ');
      }
      text(' ');
    }
    text('  ');
  }
  text(' ');
  if (s.scaving === 79) {
    text(' ');
    if (s.adpos === 0) {
      text(' ');
      s.pic = 122;
      text(
        " You're greeted by an old officer dressed in a Skyguard uniform as you enter the lobby. After declaring your intention to speak with Lt. Heyes, you're immediately guided to the third floor, where Heyes' has his office. ",
      );
    }
    text(' ');
    if (s.adpos === 1) {
      text(' ');
      s.pic = 123;
      html(
        ' Lt. Heyes stands up as the officer declares your presence, before leaving the two of you alone inside his room. <br>' +
          '<br><strong>You:</strong> ',
      );
      el('em', {}, () => {
        text("It's done. The facility has been cleared and Hasan will no longer be a threat to this city. ");
        if (s.amirfriend === 1) {
          text("Unfortunately, the man managed to escape, but here's the evidence that you'll need to prosecute him.");
        } else {
          text("He's dead. Here's all the evidence you need to bring the rest of his household down.");
        }
      });
      html('<br><br><strong>Lt. Heyes:</strong> ');
      el('em', {}, () => {
        if (s.amirfriend >= 1) {
          text(
            "Ah, how unfortunate that he escaped. Well, can't do much about it now. These documents will probably be more than enough to ramp up a case against him. So... Good work. ",
          );
        } else {
          text("Excellent. I knew you'd be a good contractor.");
        }
        html(
          ' I\'ll make sure the right people hear about your deeds. And that these documents don’t reach the "wrong people" if you know what I mean.  <br>' +
            '<br>' +
            " So. As I said earlier, there can't be any monetary transactions between the Commander Departments and yourself but as a token of our appreciation, you'll have free hands acquiring any assets from Mr. Hasan's penthouse in Crow's End. His house in The Palace is out of our reach but I'll make sure the Crow's captain holds his patrols back while you… rummage through Hasan's belongings. <br>" +
            '<br> Sounds good? ',
        );
      });
      text(' ');
    }
    text(' ');
    if (s.adpos === 2) {
      html(' Alright! <br><br><strong>Lt. Heyes:</strong> ');
      el('em', {}, () => {
        text(
          "I also believe his precious daughter is there. She's, ehm, part of his assets (smile). You're free to do what you want with her. And thanks again, Mr. ",
        );
        show(s.pcLastName, '$pcLastName');
        text(". I'll be in touch if something else comes up.");
      });
      html('<br><br><br>');
      include('MissionComp');
      html('<br><br><strong>Standing (Republic):</strong> +1. ');
      s.faction.ikaanos.standing += 1;
      text(' ');
      s.quest_ai = 14;
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.scaving === 80) {
    text(' ');
    if (s.adpos === 0) {
      html(
        ' Esterhazy towers – also known as "The Beacon of Earth" – is a majestic sky-scraper with a history that goes back at least 250 years. Today, a league of apartment owners are heroically trying to maintain the 72-floor building, which is in a surprisingly good shape for a pre-Severance building of this size. <br>' +
          '<br>' +
          " There's no trouble for a man of your status to enter the lobby, where you're able to view a list of the house's many tenants. <br>" +
          '<br>  An "A. Hasan" owns an apartment on the top floor.  ',
      );
      s.pic = 124;
      text(' ');
    }
    text(' ');
    if (s.adpos === 1) {
      text(' ');
      s.gateopen = true;
      text(
        ' Thankfully, Esterhazy Towers sports a unique feature – a fully functional elevator, installed in the early 2280s and still working, even if a few troublesome nudges during your ascent tell you that a professional technician probably should take a look at it. ',
      );
      if (t.genmerc !== undefined) {
        html('<br><br>');
        el('strong', {}, () => {
          show(t.genmerc, '_genmerc');
          text(':');
        });
        html(" <em>If the fall won't kill us, maybe the view will (chuckle).</em> ");
      }
      text(' ');
      if (s.tech <= 39) {
        html(
          '<br><br>' +
            ' This incredible experience, combined with your lacking understanding of technical stuff, has increased your <strong>' +
            'Science skill (+1)</strong>!',
        );
        s.tech += 1;
        text(' ');
      }
      html(
        '<br><br>' +
          " After almost five minutes of traveling up the narrow elevator shaft, you're standing in a grand corridor with a total of 12 apartment doors. This floor is richly decorated in the Neo-Victorian style that was incredibly popular back in the mid 2200s.  <br>" +
          '<br> The "A. Hasan" door is located further down the corridor. It seems locked. ',
      );
      s.pic = 125;
    }
    text(' ');
    if (s.adpos === 2) {
      text(' ');
      s.crash = true;
      html(
        " Knowing that you have Skyguard PD's blessing, you break through the thin door without using any form of discretion.  <br>" +
          '<br>' +
          ' You hear a loud shriek of terror as you make your forceful entry into the apartment, which is actually smaller than you thought.  <br>' +
          '<br>' +
          " In a picturesque living room, decorated with modern art and expensive furniture, stands two scared-looking girls, who're somewhat familiar from your recent visit to the Hasan household. ",
      );
      if (s.amirloot3 === 0) {
        html(
          '<br><br>' +
            "There's also a large amount of valuable goods and jewelry lying around on tables and stuffed into decorated haal-wood bookshelves.",
        );
      }
      html(
        '<br><br>' +
          ' The older-looking of the two girls cries out after a couple of seconds of shock-ridden silence: <br>' +
          '<br><em>' +
          "My name is Aisha Hasan, daughter of Lord Amir. What are YOU doing here? Filthy… raider scum! I'll call security if you don’t leave right away.</em>" +
          ' ',
      );
      s.pic = 126;
      text(' ');
    }
    text(' ');
    if (s.adpos === 77) {
      text(' ');
      s.pic = 124;
      html(
        " You have returned to Esterhazy towers. There's still <em>goods</em>" +
          ' at this location that you can pick up. ',
      );
    }
    text(' ');
    if (s.adpos === 3) {
      html(
        ' <strong>You:</strong> <em>' +
          'Aisha Hasan, you are now my property. That goes for your little friend as well. Amir Hasan is wanted for high-treason and all his non-property assets have been signed over to me. <br>' +
          '<br>' +
          " I'll take you to my household where we'll find a proper spot for both of you. … Your old life is over. </em>" +
          '<br><br><strong>Aisha:</strong> <em>' +
          "(Sobbing) W… What are you talking about? Where's my father? You dirty bastard. You'll pay for this! I promise!</em>" +
          '<br><br><center> <div class="blink_me"> <strong>ASSET LOCATION UNLOCKED!</strong> </div> </center>',
      );
      s.missiontake = true;
      html(
        '<br><br><strong>Aisha Hasan</strong> and <strong>Farah Samad</strong>' +
          " will remain at this location until you've claimed and transferred them over to your household. ",
      );
      s.quest_ai = 15;
      text(' ');
    }
    text(' ');
    if (s.adpos === 4) {
      html(' <strong>You:</strong> ');
      el('em', {}, () => {
        text(
          "Take it easy, girl. You're free to go. Both of you. But you better hurry. Your father is wanted for high-treason. ",
        );
        if (s.amirfriend === 1) {
          text("He's alive, but he's fled north. I don’t know to where.");
        } else {
          text(
            "I… ehm, have no updates on his current status but you need to focus on getting yourself out of Ikaanos – and put some clothes on your little sister. She'll get snatched and turned into a raider's fuck-toy the moment you'll leave Westside.",
          );
        }
        text(' GO!');
      });
      html('<br><br><strong>Aisha:</strong> ');
      el('em', {}, () => {
        text('Thank you. I will not forget this. ');
        s.aishago = 1;
        text(' Come, Farah. We need to run!');
      });
      text(' ');
      s.quest_ai = 16;
      text(' ');
    }
    text(' ');
    if (s.adpos === 5) {
      html(
        ' <strong> x3 units of Gold added to Inventory!<br> x3 Artifacts (Rare) added to Inventory!<br>' +
          ' x1 Art added to Inventory!<br> x4 Gold necklaces added to Inventory!<br> </strong> ',
      );
      s.take = 1;
      text(' ');
      s.gold += 3;
      text(' ');
      s.ownart += 1;
      text(' ');
      s.ownartifact3 += 3;
      text(' ');
      s.ownnecklace3 += 4;
      text(' ');
      delete s.amirloot3;
      text(' ');
    }
    text(' ');
    if (s.adpos === 6) {
      text(' ');
      t.call = 17;
      text(' ');
      include('IncludeSlave');
      text(' ');
      include('GirlCheck');
      text(' ');
      if (t.okadd === false) {
        html('<br><br><center><strong>Maximum number of NPCs reached!</strong></center>');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 7) {
      text(' ');
      t.call = 209;
      text(' ');
      t.outadd = 209;
      text(' ');
      include('IncludeSlave');
      text(' ');
      include('GirlCheck');
      text(' ');
      if (t.okadd === false) {
        html('<br><br><center><strong>Maximum number of NPCs reached!</strong></center>');
      }
      text(' ');
      delete s.amirloot5;
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.scaving === 81) {
    html(
      " You're standing in front of <em>Tancred's Stone</em>" +
        " – a prized artifact by the Elder Cult's most devoted worshippers. <br><br>" +
        " The Historical Society believes it's a religious runestone left by The First Wavers but several investigations have concluded it might be much older than that. ",
    );
    if (s.tancwor === 1) {
      html('<br><br>');
      addmins(18);
      text(' ');
      s.daycount += 3;
      text(' ');
      el('strong', {}, () => {
        el('em', {}, () => {
          text('You spend roughly 15 minutes worshipping the ');
          if (s.mcrel.devotion >= 100) {
            text('The Cult of The Elder');
          } else {
            text('mysteries of Raana');
          }
          text('!');
        });
      });
      html(
        '<br><br> Your <strong>Devotion (+5)</strong> has increased! <br><br> You have also regained <strong>' +
          'Stamina points (+1)</strong>! ',
      );
      s.stampoints += 1;
      text(' ');
      s.tancwor = 2;
      text(' ');
      s.mcrel.devotion += 5;
      text(' ');
    }
    text('    ');
  }
  text(' ');
  if (s.scaving === 82) {
    text(' ');
    if (s.adpos === 0) {
      html(
        " After asking some local street urchins about Mr. Jackson's whereabouts, you're able to track the once-famous guitarist to a derelict shack close to the waterside. <br>" +
          '<br> There, you find your target leaning strangely relaxed against an old brick wall. <br><br>' +
          '<strong>Tuner:</strong> <em>Ye? Can I help you?</em> ',
      );
    }
    text(' ');
    if (s.adpos === 1) {
      html(
        ' <strong>You:</strong> <em>' +
          "I'm here to bring you in. You know you're wanted for embezzlement, right?</em><br><br><strong>" +
          'Tuner:</strong> <em>' +
          "What the fuck? Yo, that was a long time ago and just one big misunderstanding. I didn't even frakking know those assholes were still looking for me. It was a bad investment. Nothin' illegal! Nothin' illegal at all! <br>" +
          "<br>Anyways, I'm not going anywhere. Have a nice day, Sir.</em> ",
      );
    }
    text(' ');
    if (s.adpos === 2) {
      html(
        " <strong>You:</strong> <em>I got your bounty document right here. You're mine.</em><br><br><strong>" +
          'Tuner:</strong> <em>' +
          "Well, then you'll have to do your best to kick me down on the ground cuz' this brother isn't goin' back. And I'm warning you, I'm very, fucking quick.</em>" +
          ' ',
      );
    }
    text(' ');
  }
  text(' ');
  if (s.scaving === 83) {
    text(' ');
    if (s.wreden === undefined) {
      s.wreden = 1;
    }
    text(' ');
    if (s.adpos === 0) {
      text(
        " It takes you over two hours to pass through Wreden Gorge, a water-infested temperate jungle that runs like a scar between Sewo's Bend and Eryn Hill.  ",
      );
      if (s.wreden === 1) {
        html('<br><br> Suddenly, you hear how something large is moving through the trees up ahead! <br><br>');
        if (t.genmerc !== undefined) {
          text(' ');
          el('strong', {}, () => {
            show(t.genmerc, '_genmerc');
            text(':');
          });
          html(' <em>That doesn’t sound good.</em> ');
        }
        text(' ');
      }
      text(' ');
      addhours(2);
      text(' ');
      s.daycount += 20;
      text(' ');
      s.noshow = true;
      text(' ');
      include('WeatherTimeEffect');
      text(' ');
    }
    text(' ');
    if (s.adpos === 1) {
      html(
        ' A moment later, a huge shadow emerges from the forest! <br><br>' +
          ' The creature resembles a small charuck with a strangely distorted head and snakish appendixes that emerge like tusks from underneath a shark-toothed mouth.  <br>' +
          '<br>',
      );
      if (t.genmerc !== undefined) {
        text(' ');
        el('strong', {}, () => {
          show(t.genmerc, '_genmerc');
          text(':');
        });
        html(' <em>Crap! Formations!</em> ');
      }
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.scaving === 84) {
    text(' ');
    if (s.oldonedata !== 0) {
      text(' ');
      if (s.oldone4 >= 14) {
        text(" You approach the crash site again and marvel at the strange vessel that's embedded in Raana's soil.  ");
      }
      text(' ');
      if (s.oldone4 <= 13) {
        text(' ');
        if (s.adpos === 0) {
          html(
            ' You carefully approach a small crater that seems to harbor a meteorite or some form of vessel that has crashed into the surface of Raana. <br>' +
              '<br>' +
              " There's a lingering smell of smoke and ozone over the area, as if an active power source somewhere still generates an output. ",
          );
          if (t.genmerc !== undefined && t.nichere !== true) {
            html('<br><br>');
            el('strong', {}, () => {
              show(t.genmerc, '_genmerc');
              text(':');
            });
            html(' <em>Holy shit, what is this?</em> ');
          }
          text(' ');
          if (t.nichere === true) {
            html(
              '<br><br><strong>Nicole:</strong> <em>' +
                "Do you smell that? It's like a destroyed energy core, or a broken plasma rifle.</em> ",
            );
          }
          text(' ');
        }
        text(' ');
        if (s.adpos === 1) {
          html(
            "  You look down the crater and see something that feels tremendously alien. It is indeed a vessel of some sort, with glowing lights and a central power source that's still active.  <br>" +
              '<br>' +
              '  After soaking the marvelous sight for well over a minute, you try to observe the thing with a more scientific approach. <br>' +
              '<br>' +
              ' The star vehicle must be about 30 feet in diameter, at least the visible part of it, with an open utility hatch that seems to expose some form of strange computer interface. ',
          );
        }
        text(' ');
        if (s.adpos === 2) {
          html(
            ' You move down toward the alien vessel and take a closer look at the hatch. <br><br>' +
              " While the interface has a type of screen and user input that're utterly advanced, you're somehow able to understand parts of it. There's also a data transfer protocol that you think could be used to access information – as long as you have some sort of portable computer. <br>" +
              '<br>' +
              ' You could probably extract that information and try to decrypt or study the alien data more closely at home. <br>' +
              '<br><div class="blink_me"> <strong>Journal updated!</strong> </div><br><strong>' +
              'Extracting data requires a handheld computer (lvl 1+)!</strong> ',
          );
          s.missiontake = true;
          text(' ');
          s.oldone4 = 14;
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text('  ');
    if (s.oldonedata === 0) {
      html(
        ' <strong>DATA EXTRACTED!</strong><br><br><div class="blink_me"> <strong>Journal updated!</strong>' + ' </div>',
      );
      s.goodhack = true;
      s.oldonedata = 1;
    }
    text(' ');
  }
  text(' ');
  if (s.scaving === 85) {
    text(' ');
    if (s.adpos === 0) {
      html(
        " You approach a seemingly abandoned camp that lies next to a small river that runs quietly through Eryn Hill's thick undergrowth. <br>" +
          '<br>' +
          ' The camp is engulfed by a horrible smell of rotten flesh. A nearby human corpse, half-eaten by small animals, is obviously the source of the unbearable stench.  <br>' +
          '<br> There are also several interesting items inside one of the tents that are still standing. ',
      );
      if (t.genmerc !== undefined) {
        html('<br><br>');
        el('strong', {}, () => {
          show(t.genmerc, '_genmerc');
          text(':');
        });
        html(' <em>Looks like it has been abandoned for at least a week. And thoroughly ransacked.</em> ');
      }
      text('  ');
    }
    text(' ');
    if (s.adpos === 1) {
      html(
        ' <strong>x5 units of Merchandise added to Inventory!<br> x4 Energy Cells added to Inventory!<br>' +
          ' Clue added (note)! </strong> ',
      );
      s.missiontake = true;
      text(' ');
    }
    text(' ');
    if (s.adpos === 3) {
      html(
        '<div class="padd20right padd20left written2 tex16px"> Day 2, at camp<br>' +
          " I'm fearing for my life so I've decided to take notes if Master returns and finds that I'm either gone or have perished. This is the beginning of the second day after you headed back to Ikaanos to investigate what you've recovered from the probe. There are shadows lurking about, and strange noises at night that keep me awake. I will try to get a few hours of sleep tonight. I'm certainly in need of them.  <br>" +
          '<br> Day 4, at camp/Calypso site<br>' +
          " No human activities spotted. Four days have almost pasted. I believe our expedition went unnoticed. I have been stricken by a horrible fever that've ravaged my body and dreams for the past 30 hours. Strange noises are also coming from the Calypso site. Every twenty hours or so, some sort of engine spins up, like it's trying to break free from Raana's grip.  <br>" +
          '<br> Day 5, at camp<br>' +
          " I've spent today doing soil and vegetation tests around the crash site. I believe that the vessel crashed on Raana roughly 30 months ago. That's 2.5 years. I've had to fight two chanoga wasps that tried to attack me when I was up at the site. <br>" +
          '<br> Day 6, at camp<br>' +
          ' Studies performed today. No further information revealed. Got stung by one of the chanoga creatures. Fever has returned. Feeling very sick.     </div>' +
          '<br><br><strong>Journal updated!</strong> ',
      );
      s.missiontake = true;
      text(' ');
    }
    text(' ');
  }
}
