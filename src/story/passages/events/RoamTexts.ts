// Migrated from Twine passage "RoamTexts" (tags: nobr).
import { el, html, include, random, s, show, t, text } from '../../api';

export const meta = { name: 'RoamTexts', tags: ['nobr'] };

export default function p_RoamTexts() {
  if (s.action5b !== true) {
    text(' ');
    s.descroll = random(1, 3);
    text(' ');
    s.action5b = true;
    text(' ');
  }
  t.rand2 = random(1, 3);
  t.ran4 = random(1, 6);
  if (s.givecash === undefined) {
    text(' ');
    if (t.npc.girlid === 1 && s.pic >= 1) {
      text(' ');
      if (s.adpos === 0) {
        text(" You find Lovisa working for the Tillingasts, who've taken her in as a maid.  ");
      }
      text(' ');
      if (s.adpos === 1) {
        html(' <strong>You:</strong> <em>How are you doing, Lovisa?</em><br><br><strong>Lovisa:</strong> ');
        el('em', {}, () => {
          text(' ');
          if (t.npc.masterlove <= 59) {
            text(' ');
            if (t.rand2 === 1) {
              text(
                "Fairly well, I'd say. Mrs. Tillingast is treating me nicely. Was there something you wanted to discuss? I hope I didn’t leave anything behind in my old chambers.",
              );
            }
            text(' ');
            if (t.rand2 === 2) {
              text("I'm doing good, thank you. Soo… Why are you here?");
            }
            text(' ');
            if (t.rand2 === 3) {
              text(
                "I'm good, thanks. Well-fed and got a roof over my head. Mrs. Tillingast is a pretty kind matron. It could be much worse.",
              );
            }
            text(' ');
          } else {
            text(' ');
            if (t.rand2 === 1) {
              text(
                "I… I'm good, I guess. I miss living over at your place, though. Mr. Tillingast's getting old. His dementia is not pretty.",
              );
            }
            text(' ');
            if (t.rand2 === 2) {
              text(
                'I… I guess I like it here. Miss you terribly, though. The Tilligasts are nice but also very… old. And boring.',
              );
            }
            text(' ');
            if (t.rand2 === 3) {
              text(
                "I'm fine. I think I've learned my lesson, for whatever reason you dismissed me. Could I… What was it you wanted to discuss?",
              );
            }
            text(' ');
          }
          text(' ');
        });
        text(' ');
      }
      text('  ');
    }
    text(' ');
    if (t.npc.girlid === 2) {
      text('  ');
      if (s.adpos !== 1) {
        text(' ');
        if (s.descroll === 1) {
          text('You find Rebecca squatting next to a haphazardly built fireplace inside a marshy grove of trees.');
        }
        text(' ');
        if (s.descroll === 2) {
          text(
            'You find Rebecca in a makeshift camp just a stone throw away from the dirt track leading through this area.',
          );
        }
        text(' ');
        if (s.descroll === 3) {
          text("Rebecca is currently squatting next to a makeshift fireplace, where she's preparing some food.");
        }
        html('<br><br>');
        el('strong', {}, () => {
          show(t.npc.girlname, '_npc.girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (t.npc.daysa <= 1) {
            text(' ');
            if (t.rand2 === 1) {
              text('Aye?');
            }
            text(' ');
            if (t.rand2 === 2) {
              text('Yeah? What do you want?');
            }
            text(' ');
            if (t.rand2 === 3) {
              text('Lucky I didn’t shoot you coming in here. What do you want?');
            }
            text(' ');
          } else {
            text(' ');
            if (t.npc.willpower >= 15) {
              text(' ');
              if (t.rand2 === 1) {
                text('Hey! Look what the wrool-cat brought in. How may I help you (wry smile)?');
              }
              text(' ');
              if (t.rand2 === 2) {
                text('Oh. Look. My ex-boyfriend. Want some wrool meat?');
              }
              text(' ');
              if (t.rand2 === 3) {
                text("Well, look who's here. I guess you miss me?");
              }
              text(' ');
            } else {
              text(' ');
              if (t.rand2 === 1) {
                text('Hey! Mr. ');
                show(s.pcLastName, '$pcLastName');
                text('. How nice to see you.');
              }
              text(' ');
              if (t.rand2 === 2) {
                text('Oh, Sir. Hello. How can I help you (sad smile)?');
              }
              text(' ');
              if (t.rand2 === 3) {
                text('Oh, I didn’t see you, Sir. How may I be of assistance?');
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
        text(
          " You provide Rebecca with some silver coins, hoping they'll make stay in Marston Swamps a little less unpleasant. ",
        );
        if (t.npc.masterlove <= 69) {
          html('<br><br> Her <strong>Affection (+1)</strong> toward you has increased! ');
          t.npc.masterlove += 1;
          text(' ');
        }
        text(' ');
        if (t.npc.happiness <= 69) {
          html("<br><br> Rebecca's <strong>Happiness (+1)</strong> has increased! ");
          t.npc.happiness += 1;
          text(' ');
        }
        text(' ');
        s.adpos = 0;
        text(' ');
      }
      text('  ');
    }
    text(' ');
    if (t.npc.girlid === 3) {
      text(" You find Amelia roaming the block surrounding Westside's old Catholic Church. ");
      if (s.faction.ikaanos.control <= 14) {
        html(
          '<br><br>' +
            'She looks like a scared little bird but continues to defy the dangers of the crumbling society around her.',
        );
      }
      html("<br><br> You believe she's willing to enter servitude again – if you have a place open for her. ");
    }
    text(' ');
    if (t.npc.girlid === 4) {
      text(
        "  You find Juno inside the grove of giant haal-trees that was once a quaint little park in Stokke Hills. Right now, she's ",
      );
      if (s.descroll === 1) {
        text('gathering firewood from a nearby fallen tree.');
      }
      text(' ');
      if (s.descroll === 2) {
        text('repairing a large tent that she uses for sleeping and storing goods.');
      }
      text(' ');
      if (s.descroll === 3) {
        text("tending to a small fire while preparing tonight's dinner.");
      }
      html('<br><br>');
      el('strong', {}, () => {
        show(t.npc.girlname, '_npc.girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.npc.daysa <= 3) {
          text(' ');
          if (t.rand2 === 1) {
            text('Hi. Wanna give it another shot?');
          }
          text(' ');
          if (t.rand2 === 2) {
            text('Oh. You came back? I really believe we can become quite useful for each other.');
          }
          text(' ');
          if (t.rand2 === 3) {
            text('Hey, Sir. You changed your mind?');
          }
          text(' ');
        } else {
          text(' ');
          if (t.npc.masterlove >= 30 && t.npc.scarefactor <= 2) {
            text(' ');
            if (t.rand2 === 1) {
              text("Hey! I've missed you.");
            }
            text(' ');
            if (t.rand2 === 2) {
              text('Oh, hello, my savior. How can I help? Need expedition members?');
            }
            text(' ');
            if (t.rand2 === 3) {
              text(
                "Oh, by the Eye, you startled me. … Sorry, but this place is really not safe. You… Ehm, don't happen to have a room available?",
              );
            }
            text(' ');
          } else {
            text(' ');
            if (t.rand2 === 1) {
              text("We didn’t get a good start, okay, but I'm willing to try again. I have no other place to go.");
            }
            text(' ');
            if (t.rand2 === 2) {
              text("Alright… I… I guess I'm ready to try things again, if you have a bed open for me.");
            }
            text(' ');
            if (t.rand2 === 3) {
              text("Oh. It's you. How c… What do you want?");
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
      });
      text('  ');
    }
    text(' ');
    if (t.npc.girlid === 5) {
      text("  You find Piper living in one of Marston Avenue's many sod houses, where she's ");
      if (s.descroll === 1) {
        text("currently preparing dinner to her housekeeper's children.");
      }
      text(' ');
      if (s.descroll === 2) {
        text('currently hanging some laundry belonging to the houseowner.');
      }
      text(' ');
      if (s.descroll === 3) {
        text("currently preparing a fire for tonight's dinner.");
      }
      html('<br><br>');
      el('strong', {}, () => {
        show(t.npc.girlname, '_npc.girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.npc.daysa <= 3) {
          text(' ');
          if (t.rand2 === 1) {
            text('Oh. Mr. ');
            show(s.pcLastName, '$pcLastName');
            text('. How nice to see you again.');
          }
          text(' ');
          if (t.rand2 === 2) {
            text('Oh, Sir. I didn’t hear you. Welcome. How can I be of service?');
          }
          text(' ');
          if (t.rand2 === 3) {
            text('Hello, Sir. Welcome to my humble abode. ');
          }
          text(' ');
        } else {
          text(' ');
          if (t.npc.masterlove >= 30 && t.npc.scarefactor <= 2) {
            text(' ');
            if (t.rand2 === 1) {
              text('Hello, Sir. How can I help you?');
            }
            text(' ');
            if (t.rand2 === 2) {
              text('Ah, Mr. ');
              show(s.pcLastName, '$pcLastName');
              text('. I didn’t hear you come in. Please, sit down.');
            }
            text(' ');
            if (t.rand2 === 3) {
              text(
                'Oh, Sir. Hello. How can I be of service? Let me just… nudge this one… there. So. What did you want?',
              );
            }
            text(' ');
          } else {
            text(' ');
            if (t.rand2 === 1) {
              text(
                "Hello, Sir. I'm sorry things turned out they did. I'm sorry if I did anything wrong. May I please return?",
              );
            }
            text(' ');
            if (t.rand2 >= 2) {
              text('Oh… Hello. Ehm. Welcome.');
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
      });
      text('  ');
    }
    text(' ');
    if (t.npc.girlid === 6 && s.pic >= 1) {
      text('  ');
      if (s.inve.mich === undefined) {
        text(' ');
        s.inve.mich = { money: 0, main: 0, sec: 0, three: 0, standing: 0 };
        text(' ');
      }
      text(' ');
      if (s.descroll === 1) {
        s.pic = 1;
        text(
          " You find Michelle sitting in the Hakusan-inspired backyard of the widow Oakton's building, where she's reading a thin paperback.",
        );
      }
      text(' ');
      if (s.descroll === 2) {
        s.pic = 3;
        html(
          ' After inquiring about Michelle from the aging Mrs. Oakton, you find the girl inside her room up on the second floor. <br>' +
            '<br>',
        );
        s.michlive = 1;
        s.michlive += s.inve.mich.main;
        s.michlive += s.inve.mich.sec;
        if (s.michlive <= 2) {
          text(
            "The chamber she's living in is unfortunately a deplorable sight. It's not just the cockroaches and mold-infested ceiling that makes her abode so nauseating – the girl is forced to sleep on a mattress on the floor, eat from broken kitchen wares and wash herself in a horse trench outside on the street.",
          );
        }
        text(' ');
        if (s.michlive >= 3 && s.michlive <= 4) {
          text(
            "It's a rather basic chamber with a single bed, a newly purchased carpet, and a small closet for hanging clothes and stow away personal belongings.",
          );
        }
        text(' ');
        if (s.michlive === 5) {
          text(
            "It's a nicely decorated chamber with modern paintings, a warm carpet, a large bed for two and a double closet with more room than the girl will ever need for her meager belongings.",
          );
        }
        text(' ');
        if (s.michlive >= 6) {
          text(
            "It's a luxurious chamber with a delver pelted sofa, a large bed with satin sheets and a hand-woven tribal carpet that adds a sophistication that outmatches every other room in the neighborhood. Michelle is indeed a lucky girl living like this.",
          );
        }
        text(' ');
      }
      text(' ');
      if (s.descroll === 3) {
        text(
          "You find Michelle inside Mrs. Oakton's building, where she's busy with one of the many chores the old lady forces her to perform in exchange for lodging and food.",
        );
      }
      text(' ');
      if (s.descroll === 4) {
        text(
          "Michelle puts her clothes back on in a hurry, whispering a prayer that Mrs. Oakton didn't hear the wild fornication taking place upstairs. ",
        );
        t.rand2 = 99;
      }
      html('<br><br>');
      el('strong', {}, () => {
        show(t.npc.girlname, '_npc.girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        t.ranoak = random(1, 3);
        text(' ');
        if (t.rand2 === 99) {
          text(' ');
          if (t.ranoak === 1) {
            text("We gotta be more quiet next time. Please. She thinks I'm ten years old or something.");
          }
          text(' ');
          if (t.ranoak === 2) {
            text("I'll know tomorrow. By what kinda look she'll give me (grin).");
          }
          text(' ');
          if (t.ranoak === 3) {
            text("Wow. That was intense. I hope I'll still have a place to live tomorrow.");
          }
          text(' ');
        }
        text(' ');
        if (t.npc.daysa <= 1) {
          text(' ');
          if (t.rand2 === 1) {
            text('Oh. Hello, Sir. Thanks again for helping me.');
          }
          text(' ');
          if (t.rand2 === 2) {
            text("Oh, it's you! My savior. Thanks again! ");
          }
          text(' ');
          if (t.rand2 === 3) {
            text('Hello, Sir. Ho… How can I be of service?');
          }
          text(' ');
        } else {
          text(' ');
          if (t.npc.masterlove <= 9 || t.npc.scarefactor >= 3) {
            text(' ');
            if (t.rand2 === 1) {
              text('What is it? ');
              if (t.npc.willpower >= 10) {
                text('Fucking asshole.');
              }
              text(' ');
            }
            text(' ');
            if (t.rand2 === 2) {
              if (t.npc.willpower >= 10) {
                text('What the hell do you want, asshole?');
              } else {
                text('Y… Yes, Sir. How can I help you? (fake smile)');
              }
              text(' ');
            }
            text(' ');
            if (t.rand2 === 3) {
              if (t.npc.willpower >= 10) {
                text("Hey, asshole. Didn’t thought I'd see you again. ");
              } else {
                text('Oh. Hello (fake smile). How can I help you?');
              }
              text(' ');
            }
            text(' ');
          } else {
            text(' ');
            if (t.rand2 === 1) {
              text("Oh, it's you! I hope everything is fine back home.");
            }
            text(' ');
            if (t.rand2 === 2) {
              text('Ah, Mr. ');
              show(s.pcLastName, '$pcLastName');
              text('. What do… you want? (smile)');
            }
            text(' ');
            if (t.rand2 === 3) {
              text('Hey! Nice to see you again.');
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
      });
      text('  ');
    }
    text(' ');
    if (t.npc.girlid === 7) {
      text(' ');
      if (t.npc.salary === 0 && t.npc.willpower >= 20) {
        text(' ');
        t.npc.salary = 15;
        text(' ');
        t.npc.status = 3;
        text(' ');
      }
      text('  ');
      if (s.descroll === 1) {
        text(
          "You find Nicole sitting inside her apartment, reading an old ledger and taking notes. It looks like she's investigating something.",
        );
      }
      text(' ');
      if (s.descroll === 2) {
        text("You find Nicole down in the community kitchen, where she's preparing some food.");
      }
      text(' ');
      if (s.descroll === 3) {
        text(
          'You find Nicole inside her apartment, staring out the window, her eyes drifting away over the distant skyscrapers of Hamilton Square.',
        );
      }
      html('<br><br>');
      el('strong', {}, () => {
        show(t.npc.girlname, '_npc.girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.npc.daysa <= 1) {
          text(' ');
          if (t.rand2 === 1) {
            text('Oh. Hello. Can I help you?');
          }
          text(' ');
          if (t.rand2 === 2) {
            text("Hello, Sir. What's going on?");
          }
          text(' ');
          if (t.rand2 === 3) {
            text('Oh, Mr. ');
            show(s.pcLastName, '$pcLastName');
            text('. Can I help you?');
          }
          text(' ');
        } else {
          text(' ');
          if (t.npc.masterlove >= 20 && t.npc.scarefactor <= 2) {
            text(' ');
            if (t.rand2 === 1) {
              text(
                'So… What happened? Did I do something wrong? Thanks for freeing me and everything but I kinda liked it over at your place. Of course, I value my freedom more than any gold in Ikaanos.',
              );
            }
            text(' ');
            if (t.rand2 === 2) {
              text('Oh, hello. What do you want? Is there a spot open for me?');
            }
            text(' ');
            if (t.rand2 === 3) {
              text('Hello, Sir. How are things down in Redhaven?');
            }
            text(' ');
          } else {
            text(' ');
            if (t.rand2 === 1) {
              text("Oh. It's you. Yes?");
            }
            text(' ');
            if (t.rand2 === 2) {
              text("Well, hello. Again. I'm busy so make it quick.");
            }
            text(' ');
            if (t.rand2 === 3) {
              text('Hello. Great. What do you want?');
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
      });
      text('  ');
    }
    text(' ');
    if (t.npc.girlid === 8) {
      html(
        "  You find Rachel living on the top floor of a building belonging to her family's former agent, Mr. Tomaso, who runs a sophisticated entertainment parlor downstairs. <br>" +
          '<br>',
      );
      el('strong', {}, () => {
        show(t.npc.girlname, '_npc.girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.npc.daysa <= 1) {
          text(' ');
          if (t.rand2 === 1) {
            text("Oh, it's you. Hello.");
          }
          text(' ');
          if (t.rand2 === 2) {
            text('Mr. ');
            show(s.pcLastName, '$pcLastName');
            text(' was it? Thanks for releasing me. How are things?');
          }
          text(' ');
          if (t.rand2 === 3) {
            text('Yes, how can I help you?');
          }
          text(' ');
        } else {
          text(' ');
          if (t.npc.masterlove >= 10 && t.npc.scarefactor <= 2) {
            text(' ');
            if (t.rand2 === 1) {
              text('Oh, hello again. How can I help you?');
            }
            text(' ');
            if (t.rand2 === 2) {
              text("Hello! I've missed you. Well, almost anyway. How can I help?");
            }
            text(' ');
            if (t.rand2 === 3) {
              text('Oh, Mr. ');
              show(s.pcLastName, '$pcLastName');
              text('. Welcome to my humble abode. ');
            }
            text(' ');
          } else {
            text(' ');
            if (t.rand2 === 1) {
              text('What the hell do you want?');
            }
            text(' ');
            if (t.rand2 === 2) {
              text('What are YOU doing here?');
            }
            text(' ');
            if (t.rand2 === 3) {
              text('Yes? What the fuck do you want?');
            }
            text(' ');
            s.npccost = 4000;
            text(' ');
          }
          text(' ');
        }
        text(' ');
      });
      text('  ');
    }
    text(' ');
    if (t.npc.girlid === 10) {
      text('  ');
      if (s.pic !== 0) {
        text(' ');
        if (t.npc.willpower <= 4) {
          text(' ');
          s.npccost = 50000;
          text(' ');
          if (s.action6b !== true) {
            s.pic = 1;
          }
          text(' ');
          s.action6b = true;
          text(' After leaving your household, Averil, ');
          if (t.npc.likesadist >= 80) {
            text('with her unhealthy appetite for cocks and getting jizm forced down her throat');
          } else {
            text('now a mindless drone that knows nothing better than serving a Master');
          }
          html(
            ', has fled to the home of Mr. Thomas Ackleton, one of her old professors.  <br><br><strong>' +
              'Mr. Ackleton:</strong> ',
          );
          el('em', {}, () => {
            text(' ');
            if (t.rand2 === 1) {
              text('Ah, Mr. ');
              show(s.pcLastName, '$pcLastName');
              text(
                ". Welcome. Averil? Yeah. That little snatch is doin' so well. She loves our morning routines and everything that comes after it. Hehe, I can barely leave the house now that I have this precious thing crawlin' around here.",
              );
            }
            text(' ');
            if (t.rand2 === 2) {
              text(
                "Little Averil here is doing well, catering to her Head Professor with a fortitude that's uncommon amongst the female race. ",
              );
            }
            text(' ');
            if (t.rand2 === 3) {
              text('Ah. Hello, good Sir. Averil? Yes. Your former apprentice is doing a fantastic job. ');
            }
            html(
              '<br><br>' +
                " Getting her back? That's a big no, Sir. … Well, of course, every girl has her price. If you can muster up $50,000, she's all yours again! And if you grow tired of her, skimp the little lady aboard a carriage and direct her to me. She's always welcome. ",
            );
          });
          text(' ');
        } else {
          text(' ');
          s.npccost = 0;
          text('  ');
          if (s.action6b !== true) {
            s.pic = 3;
          }
          text(' ');
          s.action6b = true;
          html(
            " Averil is currently stationed around Whitehaven Academy, doing various odd jobs as a tutor, maid and girl dorm's guard. <br>" +
              '<br>',
          );
          el('strong', {}, () => {
            show(t.npc.girlname, '_npc.girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (t.npc.masterlove >= 60) {
              text(' ');
              if (t.rand2 === 1) {
                text('Hello, friend! Nice to you see you!');
              }
              text(' ');
              if (t.rand2 === 2) {
                text('Oh, hello, Sir. I didn’t see you. Have you been stalking me (smile)?');
              }
              text(' ');
              if (t.rand2 === 3) {
                text('Oh, ');
                show(s.pcFirstName, '$pcFirstName');
                text('. How wonderful to see you. Are things going well down in Redhaven?');
              }
              text(' ');
            } else {
              text(' ');
              if (t.rand2 === 1) {
                text("Oh, hello. It's you. What do you want?");
              }
              text(' ');
              if (t.rand2 === 2) {
                text('Hello, Sir. Can I help you?');
              }
              text(' ');
              if (t.rand2 === 3) {
                text("Oh, you're a familiar sight. How can I help you?");
              }
              text(' ');
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
      }
      text('  ');
    }
    text(' ');
    if (t.npc.girlid === 11) {
      text('  ');
      if (s.quest_aria <= 18) {
        text(' ');
        if (s.descroll === 1) {
          text(
            'Aria is currently busy teaching some adolescent kids about the art of warfare – fighting with sticks, shooting slingshots and setting up an ambush.',
          );
        }
        text(' ');
        if (s.descroll === 2) {
          text('You find Aria inside one of the sheds adjacent to the local rebel faction HQ.');
        }
        text(' ');
        if (s.descroll === 3) {
          text("You find Aria outside in Rambler's Cliff, talking to some elders.");
        }
        html('<br><br>');
        el('strong', {}, () => {
          show(t.npc.girlname, '_npc.girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (t.rand2 === 1) {
            text('Ah, Mr. ');
            show(s.pcLastName, '$pcLastName');
            text('. How can I help you?');
          }
          text(' ');
          if (t.rand2 === 2) {
            text("Ah, it's you. You need me?");
          }
          text(' ');
          if (t.rand2 === 3) {
            show(s.pcFirstName, '$pcFirstName');
            text('. Looks like you found your renegade slave. ');
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (s.quest_aria >= 19 && s.quest_aria <= 98) {
        text(' ');
        if (s.descroll === 1) {
          text('Aria is currently busy signing documents and going through old Republic ledgers.');
        }
        text(' ');
        if (s.descroll === 2) {
          text(
            "You find Aria inside one of her offices where she's going through the endless pile of old second republic documents.",
          );
        }
        text(' ');
        if (s.descroll === 3) {
          text('Aria is currently inspecting some republic soldiers in one of the main halls.');
        }
        html('<br><br>');
        el('strong', {}, () => {
          show(t.npc.girlname, '_npc.girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (t.rand2 === 1) {
            text('Ah, Mr. ');
            show(s.pcLastName, '$pcLastName');
            text('. My wingman');
            if (s.ariarule >= 100) {
              text(' from the old days of glory');
            }
            text('. How can I help you?');
          }
          text(' ');
          if (t.rand2 === 2) {
            text("Ah, it's my old wingman. Welcome. How can the republic serve you?");
          }
          text(' ');
          if (t.rand2 === 3) {
            show(s.pcFirstName, '$pcFirstName');
            text('. ');
            if (s.descroll === 3) {
              text('Let me just finish this. Attention! Alright, you may return, Captain. … So, what do you want?');
            } else {
              text('An honored guest! How can I help you?');
            }
            text(' ');
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (s.quest_aria >= 99) {
        html(' The Swallow is currently occupying a room in the Republic Palace. <br><br>');
        el('strong', {}, () => {
          show(t.npc.girlname, '_npc.girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (t.rand2 === 1) {
            text("Master. I'm ready to resume my training.");
          }
          text(' ');
          if (t.rand2 === 2) {
            text('May The Moons bless you, Master.');
          }
          text(' ');
          if (t.rand2 === 3) {
            text('I hope you have something interesting in store for me, Master.');
          }
          text(' ');
        });
        text(' ');
      }
      text('  ');
    }
    text(' ');
    if (t.npc.girlid === 13) {
      text(' ');
      if (s.clinsex === true) {
        html(
          " You put your clothes back on and silently hope that none of the clinic's visitors caught sight of what the two of you've been doing. <br>" +
            '<br><strong>Caitlin: </strong> ',
        );
        el('em', {}, () => {
          text(' ');
          if (t.npc.likesadist >= 60) {
            text(' ');
            if (t.ran4 === 1) {
              text("Careful… don't let anyone catch us. I like it when it's just you and me.");
            }
            text(' ');
            if (t.ran4 === 2) {
              text('Mmm… I almost wish someone would walk in, just to see how daring you are (winks).');
            }
            text(' ');
            if (t.ran4 === 3) {
              text(
                "It… makes it hard to focus, knowing what you're doing, or could do to me inside the examination room (winks).",
              );
            }
            text(' ');
            if (t.ran4 === 4) {
              text('You have no idea how much this… excites me.');
            }
            text(' ');
            if (t.ran4 === 5) {
              text('Hurry, before anyone notices… Although that would be pretty hot.');
            }
            text(' ');
            if (t.ran4 === 6) {
              text("I feel… something I can't describe. Thanks for fucking me, Sir.");
            }
            text(' ');
          } else if (t.npc.willpower <= 4) {
            text(' ');
            if (t.ran4 === 1) {
              text("Sorry… I'm still trying to steady myself, Sir. That was… quite overwhelming.");
            }
            text(' ');
            if (t.ran4 === 2) {
              text(
                "Ouch… I'm alright, Sir… don't worry. Just a little shaken, if you'll forgive me, I have some tasks to do.",
              );
            }
            text(' ');
            if (t.ran4 === 3) {
              text("Pardon me, Sir… I didn't mean to lose my composure like that.");
            }
            text(' ');
            if (t.ran4 === 4) {
              text('Thank you for fucking me, Sir. I just need a moment to collect myself.');
            }
            text(' ');
            if (t.ran4 === 5) {
              text('I wasn’t expecting things to get so intense, Sir… But… thanks.');
            }
            text(' ');
            if (t.ran4 === 6) {
              text('Thank you for… fucking me, ');
              show(t.npc.callname, '_npc.callname');
              text('.');
            }
            text(' ');
          } else {
            text(' ');
            if (t.ran4 === 1) {
              text(
                "Alright, love, that was the last time we did that. Can't soil the examination room. I have a reputation to care for.",
              );
            }
            text('  ');
            if (t.ran4 === 2) {
              text(
                "(Smiles) Now that was really THE last time we did that in the examination room. What if someone would've walked in?",
              );
            }
            text('  ');
            if (t.ran4 === 3) {
              text(
                "I really enjoyed that, dear, but we should be careful. Can't do things like that here at my clinic.",
              );
            }
            text('  ');
            if (t.ran4 === 4) {
              text('Alright… Please, go to the waiting room, dear, I have to sterilize the examination bed.');
            }
            text('  ');
            if (t.ran4 === 5) {
              text('Thanks. That was intense (smiles). Okay, I have some errands to take care of.');
            }
            text('  ');
            if (t.ran4 === 6) {
              text("(Laughs) That was very unprofessional, dear. I won't allow it to happen again. ");
            }
            text(' ');
          }
          text(' ');
        });
        text(' ');
        delete s.clinsex;
        text(' ');
      } else {
        text(' ');
        if (s.inve.cat === undefined) {
          text(' ');
          s.inve.cat = { money: 0, main: 0, sec: 0, three: 0, standing: 0, yield: 0 };
          text(' ');
        }
        text('  ');
        if (s.npc.av13.state === 0) {
          text(' ');
          if (s.descroll === 1) {
            text('Caitlin is currently studying some medical texts inside her office on the second floor.');
          }
          text(' ');
          if (s.descroll === 2) {
            text(
              "You find Caitlin handing out a pain-relieving ointment to one of Westside's many back-broken industrial workers.",
            );
          }
          text(' ');
          if (s.descroll === 3) {
            text(
              'Caitlin has just finished with one of her many customers and turns toward you with an exhausted look in her face:',
            );
          }
          html('<br><br>');
          el('strong', {}, () => {
            show(t.npc.girlname, '_npc.girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (t.npc.daysa <= 1) {
              text(' ');
            } else {
              text(' ');
              if (t.npc.masterlove >= 10 && t.npc.scarefactor <= 2) {
                text(' ');
                if (t.npc.status === 10) {
                  text(" Hello, husband. What's happening? ");
                } else {
                  text(' ');
                  if (t.rand2 === 1) {
                    text('Oh, hello. Are you in need of my services?');
                  }
                  text(' ');
                  if (t.rand2 === 2) {
                    text('Oh, Sir. How can I assist you?');
                  }
                  text(' ');
                  if (t.rand2 === 3) {
                    text("Well, hello. I hope everything's fine with you (smile).");
                  }
                  text(' ');
                }
                text(' ');
              } else {
                text(' ');
                if (t.rand2 === 1) {
                  text("Yes?? What is it? I'm busy.");
                }
                text(' ');
                if (t.rand2 === 2) {
                  text("Oh. It's you. How fun. What is it?");
                }
                text(' ');
                if (t.rand2 === 3) {
                  text("I don’t know if you're welcome here but okay. What is it?");
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
          });
          text(' ');
        } else {
          text("  You decide to enter Caitlin's clinic, even if the chief doctor isn't around. ");
          t.nost = true;
          text(' ');
          t.speblock = true;
          text(' ');
          s.pic = 10;
          text(' ');
        }
        text(' ');
      }
      text('   ');
    }
    text(' ');
    if (t.npc.girlid === 14) {
      text('  ');
      if (s.descroll === 1) {
        text('You find ');
        show(t.npc.girlname, '_npc.girlname');
        text(' hanging some laundry just outside the main orphanage building.');
      }
      text(' ');
      if (s.descroll === 2) {
        show(t.npc.girlname, '_npc.girlname');
        text(' is currently busy doing some household chores at the orphanage.');
      }
      text(' ');
      if (s.descroll === 3) {
        text('You find ');
        show(t.npc.girlname, '_npc.girlname');
        text(' behind the main building of Redhaven Orphanage. ');
      }
      html('<br><br>');
      el('strong', {}, () => {
        show(t.npc.girlname, '_npc.girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.npc.daysa <= 1) {
          text(' ');
          if (t.rand2 === 1) {
            text('Oh, hello Mr. ');
            show(s.pcLastName, '$pcLastName');
            text('. How are you?');
          }
          text(' ');
          if (t.rand2 === 2) {
            text('Greetings, Sir. The madame is inside.');
          }
          text(' ');
          if (t.rand2 === 3) {
            text('Oh, hello, Master Jos… I mean Mr. ');
            show(s.pcLastName, '$pcLastName');
            text('. How can I help you?');
          }
          text(' ');
        } else {
          text(' ');
          if (t.npc.masterlove >= 10 && t.npc.scarefactor <= 2) {
            text(' ');
            if (t.rand2 === 1) {
              text('Hello again, Sir. Hope all is well (smile).');
            }
            text(' ');
            if (t.rand2 === 2) {
              text('Oh, sorry Sir, I didn’t see you. How can I be of assistance?');
            }
            text(' ');
            if (t.rand2 === 3) {
              text('Well, hello, Sir. How can I help you?');
            }
            text(' ');
          } else {
            text(' ');
            if (t.rand2 === 1) {
              text('(Awkward silence) Yes?');
            }
            text(' ');
            if (t.rand2 === 2) {
              text("Oh. It's you. (long stare)");
            }
            text(' ');
            if (t.rand2 === 3) {
              text('Fu… Oh, hello. Ehm… What… What do you want?');
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
      });
      text('  ');
    }
    text(' ');
    if (t.npc.girlid === 15) {
      text("  Eliana is currently staying at her aunt's place in south Crow's End. You catch her ");
      if (s.descroll === 1) {
        text('taking a nap in one of the large sofas.');
      }
      text(' ');
      if (s.descroll === 2) {
        text("as she's bringing in more firewood to the kitchen stove.");
      }
      text(' ');
      if (s.descroll === 3) {
        text("as she's about to head out on an errand.");
      }
      html('<br><br>');
      el('strong', {}, () => {
        show(t.npc.girlname, '_npc.girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.npc.daysa <= 1) {
          text(' ');
          if (t.rand2 === 1) {
            text("Oh. Hello. It's you! How can I be of service (smile)?");
          }
          text(' ');
          if (t.rand2 === 2) {
            text("Haha. Hello. We're far from Furry's now. But I know that look on your face.");
          }
          text(' ');
          if (t.rand2 === 3) {
            text('Hey! Did you miss me?');
          }
          text(' ');
        } else {
          text(' ');
          if (t.npc.masterlove >= 10 && t.npc.scarefactor <= 2) {
            text(' ');
            if (t.rand2 === 1) {
              text("Oh, hello, my friend. How's things?");
            }
            text(' ');
            if (t.rand2 === 2) {
              text('Hey! My favorite ex-boyfriend. How can I help you?');
            }
            text(' ');
            if (t.rand2 === 3) {
              text('Oh, hello Mr. ');
              show(s.pcLastName, '$pcLastName');
              text('. Do you want me for something?');
            }
            text(' ');
          } else {
            text(' ');
            if (t.rand2 === 1) {
              text('Is this for real? You? (disappointed smile)');
            }
            text(' ');
            if (t.rand2 === 2) {
              text('Oh God. Yeah? What is it?');
            }
            text(' ');
            if (t.rand2 === 3) {
              text("Ehm, I'm in a bit of a hurry here. What is it?");
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
      });
      text('  ');
    }
    text(' ');
    if (t.npc.girlid === 16) {
      text('  ');
      if (s.adpos !== 1) {
        text(' ');
        if (s.descroll >= 1) {
          text("You find Dakota up in her room, where she's procrastinating like a spoiled teenager.");
        }
        html('<br><br>');
        el('strong', {}, () => {
          show(t.npc.girlname, '_npc.girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (t.npc.daysa <= 1) {
            text(' ');
            if (t.rand2 === 1) {
              text("Hey, what's up?");
            }
            text(' ');
            if (t.rand2 === 2) {
              text("Hey, party-dude. What's up?");
            }
            text(' ');
            if (t.rand2 === 3) {
              text('Yeah? What do you want?');
            }
            text(' ');
          } else {
            text(' ');
            if (t.npc.masterlove >= 20 && t.npc.scarefactor <= 2) {
              text(' ');
              if (t.rand2 === 1) {
                text('Hello! I was just thinking about you.');
              }
              text(' ');
              if (t.rand2 === 2) {
                text('Oh, hello, good Sir. Need any help in Redhaven?');
              }
              text(' ');
              if (t.rand2 === 3) {
                text('Oh, finally a cool person. What can I do?');
              }
              text(' ');
            } else {
              text(' ');
              if (t.rand2 === 1) {
                text('Hey, asshole. How did you get in here? I don’t wanna talk, okay.');
              }
              text(' ');
              if (t.rand2 === 2) {
                text('H… How did Aimee let you in? Fuck… What is it?');
              }
              text(' ');
              if (t.rand2 === 3) {
                text('What the hell. I don’t wanna talk to you!');
              }
              text(' ');
            }
            text(' ');
          }
          text(' ');
        });
        text(' ');
        if (t.npc.girlid === 16 && t.npc.masterlove <= 29) {
          html(
            '<br><br>' +
              "You need to raise Dakota's Affection to Neutral+ if you want to return her to your household.",
          );
        }
        text(' ');
      }
      text(' ');
      if (s.adpos === 1) {
        html(
          ' You supply Dakota with a generous gift! <br><br> Her <strong>Affection (+1)</strong>' +
            ' toward you has increased! ',
        );
        t.npc.masterlove += 1;
        text(' ');
        s.cash -= 200;
        text(' ');
        s.adpos = 0;
        text(' ');
      }
      text('  ');
    }
    text(' ');
    if (t.npc.girlid === 17) {
      text("  Aisha is currently living a peaceful life as a dilettante at an old relative's place.  ");
      t.npc.salary = 25;
      html('<br><br>');
      el('strong', {}, () => {
        show(t.npc.girlname, '_npc.girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.npc.daysa <= 1) {
          text(' ');
          if (t.rand2 >= 1) {
            text('Yeah? What is it?');
          }
          text(' ');
        } else {
          text(' ');
          if (t.rand2 === 1) {
            text('Oh, hello again, Mr. ');
            show(s.pcLastName, '$pcLastName');
            text(". I'm doing good, thanks. Hope everything is well with you too.");
          }
          text(' ');
          if (t.rand2 === 2) {
            text('Hello! Sorry for everything. I didn’t mean for things to… Eh… Never mind. How are you?');
          }
          text(' ');
          if (t.rand2 === 3) {
            text("Hello! I've missed you. Feels strange to say that…");
          }
          text(' ');
        }
        text(' ');
      });
      text('  ');
    }
    text(' ');
    if (t.npc.girlid === 18) {
      html("  You're viewing Laika, the oldest of the two orphaned Wixx kids. <br><br>");
      if (s.descroll === 1) {
        text("Right now, she's tending to one of her moccasins.");
      }
      text(' ');
      if (s.descroll === 2) {
        text("Right now, she's busy going through her meager equipment.");
      }
      text(' ');
      if (s.descroll === 3) {
        text('Right now, Laika is busy tending to one of her knives.');
      }
      html('<br><br>');
      el('strong', {}, () => {
        show(t.npc.girlname, '_npc.girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.npc.daysa <= 1) {
          text(' ');
          if (t.rand2 === 1) {
            text('You move like a grakki, Tuwa. You have to be more silent in a place like this.');
          }
          text(' ');
          if (t.rand2 === 2) {
            text('I feel we need to leave this place, Tuwa.');
          }
          text(' ');
          if (t.rand2 === 3) {
            text("I think I'm getting sick from this place. It is unnatural.");
          }
          text(' ');
        } else {
          text(' ');
          if (t.rand2 === 1) {
            text('Ready anytime, Tuwa.');
          }
          text(' ');
          if (t.rand2 === 2) {
            text('Yes?');
          }
          text(' ');
          if (t.rand2 === 3) {
            text('How can I be of service, Tuwa?');
          }
          text(' ');
        }
        text(' ');
      });
      text('  ');
    }
    text(' ');
    if (t.npc.girlid === 19) {
      html("  You're viewing Loden, one of the orphaned Wixx kids. <br><br>");
      el('strong', {}, () => {
        show(t.npc.girlname, '_npc.girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.npc.daysa <= 1) {
          text(' ');
          if (t.rand2 === 1) {
            text('Can we please go?');
          }
          text(' ');
          if (t.rand2 === 2) {
            text('I don’t want to be here.');
          }
          text(' ');
          if (t.rand2 === 3) {
            text('Shhh! There goes that sound again. Did you hear it?');
          }
          text(' ');
        } else {
          text(' ');
          if (t.rand2 === 1) {
            text('Yeah?');
          }
          text(' ');
          if (t.rand2 === 2) {
            text("Sir. I'm ready for whatever adventures you got planned.");
          }
          text(' ');
          if (t.rand2 === 3) {
            text('Ready to go anytime, Sir.');
          }
          text(' ');
        }
        text(' ');
      });
      text('  ');
    }
    text(' ');
    if (t.npc.girlid === 20) {
      text("  You're standing in front of ");
      show(t.npc.girlname, '_npc.girlname');
      text(' ');
      show(t.npc.last, '_npc.last');
      html(
        " – a local Marstonite who lives in a nearby apartment. She's a well-known huntress and a feared sharpshooter in the entire Marston-Stokke area. <br>" +
          '<br>',
      );
      if (s.descroll === 1) {
        text("Right now, she's busy eating a meal at one of the tables.");
      }
      text(' ');
      if (s.descroll === 2) {
        show(t.npc.girlname, '_npc.girlname');
        text(' finishes a conversation with some locals before turning her attention to you.');
      }
      text(' ');
      if (s.descroll === 3) {
        show(t.npc.girlname, '_npc.girlname');
        text(' is currently standing at the bar disk, looking bored.');
      }
      html('<br><br>');
      el('strong', {}, () => {
        show(t.npc.girlname, '_npc.girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.npc.daysa <= 1) {
          text(' ');
          if (t.rand2 === 1) {
            text('Yes? Can I help you?');
          }
          text(' ');
          if (t.rand2 === 2) {
            text('Well, well, look what the wrool cat brought in. Are you in need of my services? ');
          }
          text(' ');
          if (t.rand2 === 3) {
            text('Yeah? How can I help you, ');
            if (s.masterbeauty >= 70) {
              text('handsome');
            } else {
              text('Sir');
            }
            text('?');
          }
          text(' ');
        } else {
          text(' ');
          if (t.rand2 === 1) {
            text("Oh, hello, it's you again. You're looking for a new partner? (smile)");
          }
          text(' ');
          if (t.rand2 === 2) {
            text('Well, look who it is. My favorite employer.');
          }
          text(' ');
          if (t.rand2 === 3) {
            text('Oh, hello. Did you change your mind?');
          }
          text(' ');
        }
        text(' ');
      });
      text('  ');
    }
    text(' ');
    if (t.npc.girlid === 21) {
      text('  ');
      if (s.descroll === 1) {
        text(
          "You find Armand, one of Emerald City's renowned accountants, hauled up in a crammed office that is far from what you'd expect for a man of Mr. ",
        );
        show(t.npc.last, '_npc.last');
        text("'s status.");
      }
      text(' ');
      if (s.descroll === 2) {
        text(
          'You find Armand in one of the many stone hallways, on his way to his office, carrying a cup of freshly brewed coffee.',
        );
      }
      text(' ');
      if (s.descroll === 3) {
        text(
          "You catch Armand in the great foyer of BOI – where he's watching giant kois swimming around in a huge aquarium.",
        );
      }
      html('<br><br>');
      el('strong', {}, () => {
        show(t.npc.girlname, '_npc.girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.npc.daysa <= 1) {
          text(' ');
          if (t.rand2 === 1) {
            text('Can I help you, Sir?');
          }
          text(' ');
          if (t.rand2 === 2) {
            text('Ah, Sir? Have you lost your way?');
          }
          text(' ');
          if (t.rand2 === 3) {
            text('Yes, how can I help you, Mister?');
          }
          text(' ');
        } else {
          text(' ');
          if (t.npc.masterlove >= 10 && t.npc.scarefactor <= 2) {
            text(' ');
            if (t.rand2 === 1) {
              text('Oh, hello Mr. ');
              show(s.pcLastName, '$pcLastName');
              text('. How can I be of assistance?');
            }
            text(' ');
            if (t.rand2 === 2) {
              text('Ah, a fellow gentleman. How can I help?');
            }
            text(' ');
            if (t.rand2 === 3) {
              text("Oh, it's you. How can I help, Mr. ");
              show(s.pcLastName, '$pcLastName');
              text('?');
            }
            text(' ');
          } else {
            text(' ');
            if (t.rand2 === 1) {
              text('Yeah? What the hell do you want?');
            }
            text(' ');
            if (t.rand2 === 2) {
              text('Ehm. Mr. ');
              show(s.pcLastName, '$pcLastName');
              text('. This was awk… I mean, how can I be of assistance? (fake smile)');
            }
            text(' ');
            if (t.rand2 === 3) {
              text('Yes? Ah. You. What do you want?');
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
      });
      text('  ');
    }
    text(' ');
    if (t.npc.girlid === 22) {
      text('  Roaming the beautiful square surrounding The Arena, you find Enya ');
      show(t.npc.last, '_npc.last');
      text(' – a well-known sell-sword that rents a nearby apartment. ');
      if (t.npc.happiness >= 30 && s.weatherroll >= 6) {
        html(
          '<br><br>' +
            " Enya has made it her habit to feed the pigeons flocking this area – looking almost like she's meditating while sitting on a stone bench watching the flapping creatures. ",
        );
      }
      html('<br><br>');
      el('strong', {}, () => {
        show(t.npc.girlname, '_npc.girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.npc.daysa <= 2) {
          text(' ');
          if (t.rand2 === 1) {
            text("Yeah? Hey, what's that look? I'm not a prostitute. ");
          }
          text(' ');
          if (t.rand2 === 2) {
            text('Yeah? Can I help you?');
          }
          text(' ');
          if (t.rand2 === 3) {
            text('What is it?');
          }
          text(' ');
        } else {
          text(' ');
          if (t.npc.masterlove >= 30) {
            text(' ');
            if (t.rand2 === 1) {
              text('Hello, dear. How can I help you?');
            }
            text(' ');
            if (t.rand2 === 2) {
              text('Oh, my favorite Redhavenite. How can I assist you?');
            }
            text(' ');
            if (t.rand2 === 3) {
              text('Well, hello, Sir (smile). How can I help you?');
            }
            text(' ');
          } else {
            text(' Not you again. Okay. What the hell do you want?  ');
          }
          text(' ');
        }
        text(' ');
      });
      text('  ');
    }
    text(' ');
    if (t.npc.girlid === 23) {
      text('  ');
      if (s.descroll === 1) {
        text('You find the renowned soldier, ');
        show(t.npc.girlname, '_npc.girlname');
        text(' ');
        show(t.npc.last, '_npc.last');
        text(', doing some weapon maintenance in a secluded corner of the main hall.');
      }
      text(' ');
      if (s.descroll === 2) {
        text('You catch ');
        show(t.npc.girlname, '_npc.girlname');
        text(' ');
        show(t.npc.last, '_npc.last');
        text(", a former Black Guard Marine, on the small atrium yard located in the middle of Warrior's Hall.");
      }
      text(' ');
      if (s.descroll === 3) {
        text('You catch The Black Guard, Mr. ');
        show(t.npc.last, '_npc.last');
        text(', in one of the stone hallways.');
      }
      html('<br><br>');
      el('strong', {}, () => {
        show(t.npc.girlname, '_npc.girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.npc.daysa <= 1) {
          text(' ');
          if (t.rand2 === 1) {
            text('Yes, Sir?');
          }
          text(' ');
          if (t.rand2 === 2) {
            text('Was it something you wanted, Sir?');
          }
          text(' ');
          if (t.rand2 === 3) {
            text('And who might you be?');
          }
          text(' ');
        } else {
          text(' ');
          if (t.npc.masterlove >= 10 && t.npc.scarefactor <= 2) {
            text(' ');
            if (t.rand2 === 1) {
              text('Hey, Mr. ');
              show(s.pcLastName, '$pcLastName');
              text('. You need my services again?');
            }
            text(' ');
            if (t.rand2 === 2) {
              text('I guess someone changed his mind. Welcome back.');
            }
            text(' ');
            if (t.rand2 === 3) {
              text('Oh, Mr. ');
              show(s.pcLastName, '$pcLastName');
              text('. How are you? Need my gun again?');
            }
            text(' ');
          } else {
            text(' ');
            if (t.rand2 === 1) {
              text('What?');
            }
            text(' ');
            if (t.rand2 === 2) {
              text('Oh, Mr. "Pants". What the hell do you want?');
            }
            text(' ');
            if (t.rand2 === 3) {
              text('Not interested. Go away. Unless you can pay handsomely. ');
              s.npccost = 5000;
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
      });
      text('  ');
    }
    text(' ');
    if (t.npc.girlid === 24) {
      text('  ');
      if (s.descroll === 1) {
        text('You find Mr. ');
        show(t.npc.last, '_npc.last');
        text(' inspecting some wares in the center of Redhaven market.');
      }
      text(' ');
      if (s.descroll === 2) {
        text('You find Mr. ');
        show(t.npc.last, '_npc.last');
        text(' sitting on the boardwalks smoking his pipe, overlooking the sparkling Red River.');
      }
      text(' ');
      if (s.descroll === 3) {
        text('You catch Mr. ');
        show(t.npc.last, '_npc.last');
        text(" while he's about to head into his tent in one of the squatter villages in southern Redhaven Market.");
      }
      html('<br><br>');
      el('strong', {}, () => {
        show(t.npc.girlname, '_npc.girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.npc.daysa <= 1) {
          text(' ');
          if (s.descroll === 1) {
            text(' ');
            if (t.rand2 === 1) {
              text("Ye call this a potato? It's the size of a hermil brain. Won't feed anyone.");
            }
            text(' ');
            if (t.rand2 === 2) {
              text(
                "Three jots for an apple? You're a ding darn stupid. That'd buy me a bushel of apples up at where I'm from. That's a moonhonest fact.",
              );
            }
            text(' ');
            if (t.rand2 === 3) {
              text("Now this here's a good hammer!");
            }
            html('<br><br> Ah, sorry, didn’t see you, Sir. How can I be of service? ');
          } else {
            text(' ');
            if (t.rand2 === 1) {
              text('Ah, yes? How can I help?');
            }
            text(' ');
            if (t.rand2 === 2) {
              text('Oh, sorry, didn’t see ya. Ye look like a wealthy landlord. What do you want me for?');
            }
            text(' ');
            if (t.rand2 === 3) {
              text('Oh, sorry. And who might this here man be?');
            }
            text(' ');
          }
          text(' ');
        } else {
          text(' ');
          if (t.npc.masterlove >= 10 && t.npc.scarefactor <= 2) {
            text(' ');
            if (s.descroll === 1) {
              text(' ');
              if (t.rand2 === 1) {
                text(
                  "Are ye tryin' to fool me cuz' I'm from the country? I if any knows the price of a satchel full of grain. I should call the guards on you!",
                );
              }
              text(' ');
              if (t.rand2 === 2) {
                text("This is a sorry excuse for a fruit. Must be last year's.");
              }
              text(' ');
              if (t.rand2 === 3) {
                text("Aye, I'll take me two of those, please.");
              }
              html('<br><br> Oh, Mr. ');
              show(s.pcLastName, '$pcLastName');
              text('. You need my services again? ');
            } else {
              text(' ');
              if (t.rand2 === 1) {
                text('Mr. ');
                show(s.pcLastName, '$pcLastName');
                text('. Lovely to see you. Can I help?');
              }
              text(' ');
              if (t.rand2 === 2) {
                text("Oh, Moons, this place is getting' on my nerves, Sir. You need my help again?");
              }
              text(' ');
              if (t.rand2 === 3) {
                text('Ah. Finally a familiar face in this dungah jungle. How can I be of help?');
              }
              text(' ');
            }
            text(' ');
          } else {
            text(' ');
            if (t.rand2 === 1) {
              text('Yes? What?');
            }
            text(' ');
            if (t.rand2 === 2) {
              text('Hmm… You again. Yes?');
            }
            text(' ');
            if (t.rand2 === 3) {
              text('What do you want??');
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
      });
      text('  ');
    }
    text(' ');
    if (t.npc.girlid === 25) {
      text('  ');
      if (s.wopos === 3) {
        text(' ');
        if (s.descroll === 1) {
          text('You catch ');
          show(t.npc.girlname, '_npc.girlname');
          text(' patrolling the streets outside your household. ');
        }
        text(' ');
        if (s.descroll >= 2) {
          show(t.npc.girlname, '_npc.girlname');
          text(' is currently talking to some local Redhavenites, updating himself about the latest news. ');
        }
        text(' ');
      } else {
        text(' ');
        if (s.descroll === 1) {
          text('You catch ');
          show(t.npc.girlname, '_npc.girlname');
          text(' sitting on an old bench underneath a sprawling hickory tree.');
        }
        text(' ');
        if (s.descroll >= 2) {
          text('You find ');
          show(t.npc.girlname, '_npc.girlname');
          text(' talking to one of the locals of Hamah Bay. He finishes his conversation and turns toward you:');
        }
        text(' ');
      }
      html('<br><br>');
      el('strong', {}, () => {
        show(t.npc.girlname, '_npc.girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.npc.daysa <= 1) {
          text(' ');
          if (t.rand2 === 1) {
            text('Yes, stranger?');
          }
          text(' ');
          if (t.rand2 === 2) {
            text('How can I help you, stranger?');
          }
          text(' ');
          if (t.rand2 === 3) {
            text('Yes? What do you want, stranger?');
          }
          text(' ');
        } else {
          text(' ');
          if (t.npc.masterlove >= 10 && t.npc.scarefactor <= 2) {
            text(' ');
            if (t.rand2 === 1) {
              text("Hey, buddy. What's up? Need my services again?");
            }
            text(' ');
            if (t.rand2 === 2) {
              text("I knew you'd come back. Are we gearin' up?");
            }
            text(' ');
            if (t.rand2 === 3) {
              text('Ah. Mr. ');
              show(s.pcLastName, '$pcLastName');
              text('. I smell an adventure?');
            }
            text(' ');
          } else {
            text(' ');
            if (t.rand2 === 1) {
              text('Yes, asshole?');
            }
            text(' ');
            if (t.rand2 === 2) {
              text('What the fuck do you want?');
            }
            text(' ');
            if (t.rand2 === 3) {
              text('What are you up to now, asshole?');
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
      });
      text('  ');
    }
    text(' ');
    if (t.npc.girlid === 29) {
      text('  ');
      if (s.descroll === 1) {
        text('You find Mr. Bekker out on his porch, smoking from an old pre-severance pipe. ');
        t.pipe = true;
      }
      text(' ');
      if (s.descroll === 2) {
        text(
          "You catch Mr. Bekker on the backside of his small house, where he's watering plants and doing some basic household chores. ",
        );
        t.backside = true;
      }
      text(' ');
      if (s.descroll === 3) {
        text(
          'You find Doyle sitting comfortably on his porch reading an old magazine and drinking a glass of lemonade. ',
        );
        t.mag = true;
      }
      html('<br><br>');
      el('strong', {}, () => {
        show(t.npc.girlname, '_npc.girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.npc.daysa <= 1) {
          text(' ');
          if (t.pipe === true) {
            text(' ');
            if (t.rand2 === 1) {
              text(
                "No, I don’t sell tobacco. I know it smells like a tobacco shop around here. You're not the first believin' that (hearty laughter). So, how can I help you? I'm Mr. Bekker. ",
              );
            }
            text(' ');
            if (t.rand2 >= 2) {
              text(
                '(Cough) Oh, lord Jesus and the Two Moons you startled me, young man. Come. Sit down. Why have you invaded my porch? ',
              );
            }
            text(' ');
          }
          text(' ');
          if (t.backside === true) {
            text(' ');
            if (t.rand2 === 1) {
              text(
                'Oh Dear Lord what are you… You startled me, son. Don’t ever do that again. So… How can Doyle here be of service?',
              );
            }
            text(' ');
            if (t.rand2 >= 2) {
              text('Oh, Yikes you startled me. Don’t sneak up on an old man like that again, okay?');
            }
            text(' ');
          }
          text(' ');
          if (t.mag === true) {
            text(' ');
            if (t.rand2 <= 2) {
              text(
                "Yes? Who are you and why are you disturbing an old man who's trying to read The White Herald in peace? (Laughter) just kiddin' with you, son. Come. Sit down. How may I help you?",
              );
            }
            text(' ');
            if (t.rand2 === 3) {
              text(
                "(Turns his magazine around) You're readin' something interesting or are you just a fetid blinder? (Laughter) Just kidding. Sit down, how can I help you?",
              );
            }
            text(' ');
          }
          text(' ');
        } else {
          text(' ');
          if (t.npc.masterlove >= 10 && t.npc.scarefactor <= 2) {
            text(' ');
            if (t.pipe === true) {
              text(' ');
              if (t.rand2 === 1) {
                text('Mr. Fucking ');
                show(s.pcLastName, '$pcLastName');
                text(". How wonderful to see you! Come, have some tobacco. Got a spare pipe lyin' around here.");
              }
              text(' ');
              if (t.rand2 === 2) {
                text(
                  'Oh. A familiar face. Was it the smell of tobacco who pulled ye here or are you just missing old Doyle?',
                );
              }
              text(' ');
              if (t.rand2 === 3) {
                text('Well, what a pleasure. Mr. ');
                show(s.pcLastName, '$pcLastName');
                text(". Sit, please. I'll get an extra pipe.");
              }
              text(' ');
            }
            text(' ');
            if (t.backside === true) {
              text(' ');
              if (t.rand2 === 1) {
                text('Oh, for Moons sake, ');
                show(s.pcFirstName, '$pcFirstName');
                text(
                  ". Stop sneaking up on me like that. (Laughter) Nice to see ya. I'm getting a little bored here. Even if I like talkin' to my plants. They're not the best company, though.",
                );
              }
              text(' ');
              if (t.rand2 === 2) {
                text('Hey, ');
                show(s.pcFirstName, '$pcFirstName');
                html(
                  ". Come, look at this beauty. It's a Calathea bella. My great-grandfather took a seedling from another plant that was brought here from Earth a long time ago. This is the same one. Rumors said the mother plant is over 500 years old.<br>" +
                    "<br>Anyway, what're you doin' here?",
                );
              }
              text(' ');
              if (t.rand2 === 3) {
                text('Oh, Mr. ');
                show(s.pcLastName, '$pcLastName');
                text('. Welcome back. How can I help you?');
              }
              text(' ');
            }
            text(' ');
            if (t.mag === true) {
              text(' ');
              if (t.rand2 === 1) {
                text(
                  '(Shakes head) Those frakking cultists. Doing another push… For what!? Sorry. They just make me so mad. How can I help you, Mr. ',
                );
                show(s.pcLastName, '$pcLastName');
                text('?');
              }
              text(' ');
              if (t.rand2 === 2) {
                text('Hey, Mr. ');
                show(s.pcLastName, '$pcLastName');
                text(
                  ". Look here, they're having a Roy Orbison evening down in Melrose bar tomorrow. Count me in! … Anyway… Why are you here (smile)?  ",
                );
              }
              text(' ');
              if (t.rand2 === 3) {
                text("Jesus Christ. Raana's going straight to hell. I'm glad I'm getting old. So, Mr. ");
                show(s.pcLastName, '$pcLastName');
                text('. What owes me the pleasure?');
              }
              text(' ');
            }
            text(' ');
          } else {
            text(' ');
            if (t.rand2 === 1) {
              text('Hmpf… Yes?');
            }
            text(' ');
            if (t.rand2 === 2) {
              text('What is it?');
            }
            text(' ');
            if (t.rand2 === 3) {
              text('Hello. Say what you want.');
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
      });
      text('  ');
    }
    text(' ');
    if (t.npc.girlid === 30) {
      text('  ');
      if (s.daycount <= 99 || s.daycount >= 151) {
        html(
          ' Mr. Walton leads you to a narrow stairway concealed behind a curtain. <br><br><strong>' +
            'Walton:</strong> ',
        );
        el('em', {}, () => {
          if (t.npc.daysa <= 4) {
            text(
              "He's down there, supposedly \"tuning his pistol\" again. Moons know what that actually means. (Laughs). Anyway, he's cheap, he's available, and you're more than welcome to take him off my hands.",
            );
          } else {
            text("Back for another round with my nephew, are you? Well, don't say I didn't warn you.");
          }
        });
        html(
          '<br><br>' +
            " You find Mr. Walton's nephew in a small room at the end of a vaulted corridor. His little abode, furnished with two worn sofas and a makeshift bar, would actually be quite cozy if it weren't for the dirty plates and empty beer bottles scattered across the floor. <br>" +
            '<br><strong>Bud:</strong> ',
        );
        el('em', {}, () => {
          text(' ');
          if (t.ran4 === 1) {
            if (t.npc.daysa >= 1) {
              text('Yo, my man! Welcome back! What can the Budmeister do for you today?');
            } else {
              text(
                "Oh, hey, brother! Welcome to my man cave. Aren't you the guy living up at Joe's old place? His little brother, right? Heard he went AWOL. Gotta admire a man who just packs up and disappears.",
              );
            }
          }
          text(' ');
          if (t.ran4 === 2) {
            text('Come on in! No need to knock at Club Bud. ');
            if (t.npc.masterlove >= 60) {
              text("You're practically a VIP here, ");
              show(s.pcFirstName, '$pcFirstName');
              text(
                ". Take a seat. Wanna try some of my homemade wine? It's not quite ready, but if you add enough sugar, you can barely taste what's wrong with it.",
              );
            } else {
              text(
                "I'm a bartender, philosopher, gunslinger and a professional ladies' man. All wrapped up in one handsome bastard. What can I do for you?",
              );
            }
          }
          text(' ');
          if (t.ran4 === 3) {
            text('Hey there! Always nice having a fellow Redhavenite around for a beer.');
            if (t.lovehere === true || t.michhere === true || t.averilhere === true) {
              text('(Looks at one of your girls) Especially when he brings such lovely company.');
            }
          }
          text(' ');
          if (t.ran4 === 4) {
            if (t.npc.masterlove <= 49) {
              text(
                "Yo! What's up? Welcome to Club Bud. Better than most taverns down in Dockgrave, wouldn't you say? Same smell, but the beer's cheaper. (Laughs).",
              );
            } else {
              text('My man! There he is! Good seeing you again, brother. Got some trouble for us to get into?');
            }
          }
          text(' ');
          if (t.ran4 >= 5) {
            text('Ah, a fellow Redhavenite! Come on in, buddy. Make yourself comfortable.');
            if (t.lovehere === true && s.masterage >= 45) {
              html(
                '<br><br>' +
                  "(Looks at Lovisa) And who's this lovely lady? Your daughter, perhaps? A pleasure to have someone of such beauty visiting my humble establishment. (Bows).",
              );
            }
          }
          text(' ');
        });
        text(' ');
      } else {
        html(
          ' You walk over to Mr. Walton and inquire about hiring his nephew as a mercenary. The old man puts down his paperwork and give you an almost relieved smile. <br>' +
            '<br><strong>Walton:</strong> ',
        );
        el('em', {}, () => {
          if (t.npc.daysa <= 4) {
            text(
              "He's inside the workshop doing some repair work. Or at least that's what I'm paying him to do. Feel free to interrupt him. (Chuckles) You probably won't cause any major disruptions in my business by doing so.",
            );
          } else {
            text(
              "You'll find him in the main workshop. Although you probably already knew that, considering he's… a pretty loud guy. Give him something useful to do, will you? I'm running out of things he hasn't already broken.",
            );
          }
        });
        html(
          '<br><br>' +
            " You follow Mr. Walton's directions and find Bud sitting at a cluttered workbench surrounded by tools, spare parts and several unfinished repair jobs. An open bottle of ",
        );
        if (t.npc.happiness <= 39 || t.npc.traitatt >= 97) {
          text('whiskey');
        } else {
          text('beer');
        }
        html(' stands suspiciously close to his toolbox. <br><br><strong>Bud:</strong> ');
        el('em', {}, () => {
          text(' ');
          if (t.ran4 === 1) {
            if (t.npc.daysa >= 2) {
              show(s.pcFirstName, '$pcFirstName');
              text(
                ", my man! Thank God you're here. Another hour of this shit and I'd have started drinking professionally.",
              );
            } else {
              text("Hey, buddy! Don't mind the mess. There's a system to all this. I just haven't figured it out yet.");
            }
          }
          text(' ');
          if (t.ran4 === 2) {
            text(
              "Welcome to the Budmeister's daytime prison! My uncle calls it honest employment. I call it a terrible waste of good talent.",
            );
            if (t.npc.masterlove >= 60) {
              text(" Tell me you've got something more exciting lined up, brother.");
            }
          }
          text(' ');
          if (t.ran4 === 3) {
            text(
              "Hey there! Looking for a repairman or a highly experienced mercenary? I'm much better at the second one.",
            );
            if (t.lovehere === true || t.michhere === true || t.averilhere === true) {
              text('(Looks at one of your girls) Although I do offer special rates for beautiful ladies.');
            }
          }
          text(' ');
          if (t.ran4 === 4) {
            if (t.npc.masterlove <= 49) {
              text(
                "What's up, man? If my uncle sent you to check on me, tell him everything's going according to plan. Whatever that plan was. (Laughs).",
              );
            } else {
              text("Brother! Perfect timing, yo. I was just about to take my fourth lunch break. What's happening?");
            }
          }
          text(' ');
          if (t.ran4 >= 5) {
            text(
              "Hey, bro! Come to admire the working man? Take a good look, because I don't intend to make a career out of this.",
            );
            if (t.npc.masterlove >= 50) {
              text(
                " Got any mercenary work for old Bud? Hell, I'd even settle for a walk around the block at this point.",
              );
            }
          }
          text(' ');
        });
        text(' ');
      }
      text('  ');
    }
    text(' ');
    if (t.npc.girlid === 31) {
      html(
        "  You're standing in front an unkept man in his 40s. He is scrawny and thin, except for the flappy piece of fat hanging from his abdomen; an appendix likely caused by the over-consumption of caramelized nuts. <br>" +
          '<br>',
      );
      if (s.descroll === 1) {
        text("Right now, he's busy tending to some hides in the backyard of Sloppy Moe's Tavern.");
      }
      text(' ');
      if (s.descroll === 2) {
        text(
          "Right now, he's busy turning a whole-roasted pig over a large fire in the backyard of Sloppy Moe's Tavern.",
        );
      }
      text(' ');
      if (s.descroll === 3) {
        text("Right now, he's sitting inside a deplorable shed, tending to his hunting rifle.");
      }
      html('<br><br>');
      el('strong', {}, () => {
        show(t.npc.girlname, '_npc.girlname');
        text(':');
      });
      el('em', {}, () => {
        text(' ');
        if (t.npc.masterlove <= 69) {
          text(' ');
          if (t.ran4 === 1) {
            text("Oh, hello, Mister. I is just gonna finish with this then I'm all ears and nose.");
          }
          text(' ');
          if (t.ran4 === 2) {
            text("Hiya, Mister. What's you want with me? Speak to my dad, he's inside that big house over there.");
          }
          text(' ');
          if (t.ran4 === 3) {
            text('Hello, Sir. Did dad send you here to fetch me?');
          }
          text(' ');
          if (t.ran4 === 4) {
            text("What are you wanting with me, Sir? I've done nothing!");
          }
          text(' ');
          if (t.ran4 === 5) {
            text("Oh, hello. Daddy says I shouldn’t talk to people I dun't know. Did he send you?");
          }
          text(' ');
          if (t.ran4 === 6) {
            text('Oh, hello, Mister. I is just gonna finish and then I can help you. Are you looking for the toilet?');
          }
          text(' ');
        } else {
          text(' ');
          if (t.ran4 === 1) {
            text("Oh, it's my friend! Hello, Sir! Are we out on adventures again?");
          }
          text(' ');
          if (t.ran4 === 2) {
            text("Oh, yikes! It's ");
            show(s.pcFirstName, '$pcFirstName');
            text(', my best friend. Are you here to take me home with you?');
          }
          text(' ');
          if (t.ran4 === 3) {
            text("Oh, my best friend of all times ever! Are we going out huntin' together again?");
          }
          text(' ');
          if (t.ran4 === 4) {
            text("Oh, Yippie! It's you, my favorite friend. Is… Is it okay if I call you my brother?");
          }
          text(' ');
          if (t.ran4 === 5) {
            text("Hellu again Mister! So nice to see you. Are we headin' out? Should I take my bag with me?");
          }
          text(' ');
          if (t.ran4 === 6) {
            text("Oh, it's Sir. Hello! Woho. I've missed you.");
          }
          html(' <em> </em>');
        }
        text('  ');
      });
    }
    text(' ');
    if (t.npc.girlid === 27) {
      text('  ');
      if (s.npc.av42.state === 0 || (s.npc.av42.state === -1 && s.npc.av42.happiness === undefined)) {
        text(' ');
        t.torivirax = true;
        text(' ');
      }
      text(' ');
      if (s.firstay === 2 && s.adpos >= 1) {
        text(' ');
        t.noh = true;
        text(' ');
        s.pic = 0;
        html(
          ' <strong>You:</strong> <em>' +
            'Are you looking for work? I might have a position open for a combatant soon.</em><br><br>' +
            ' The 6\'5" man slowly gets up on his feet, completely unconcerned about his nudity and noticeably burnt skin. ',
        );
        if (t.torivirax === true) {
          text(
            "The petite servant who just gave him a drink looks at Ayden like he's a demonic God – both frightening and immensely powerful, before she hurries away and leaves the two of you alone.",
          );
        }
        text(' ');
        if (s.mctraitmountain >= 51) {
          text(
            "Despite Mr. Rhoades towering statue, however, he's certainly met his match in you who stand a couple of inches taller than him.",
          );
        }
        html('<br><br> After emptying his generous whiskey glass in one sweep, ');
        if (s.mctraitmountain <= 50) {
          text('the towering man');
        } else {
          text('Ayden');
        }
        html(' responds:  <br><br>');
        el('em', {}, () => {
          if (s.mctraitmountain >= 51) {
            text('(Views you from head to toe with an impressed look on his face) ');
          }
          text(
            "I might have a couple of spare weeks ahead. If you can pay. I'm not in Ikaanos to do voluntary work, or save distressed damsels from raiders like some pansy-faced teenage boy who thinks he's the hero of this God-forsaken world. I have my price. But I'm worth it. ",
          );
        });
        text(' ');
        s.adpos = 0;
        text(' ');
        t.stopay = true;
        text(' ');
      }
      text(' ');
      if (s.firstay === 3 && s.adpos >= 1) {
        text(' ');
        t.noh = true;
        text(' ');
        s.pic = 0;
        html(
          ' <strong>You:</strong> <em>' +
            "It's an honor to meet you, Sir! The famous Ayden of Kandor. I… I never thought the day would come when I'd stand face to face with one of Raana's true heroes. Anyway. I might be looking for soldiers. Are you interested? </em>" +
            '<br><br> The 6\'5" man empties his generous whiskey glass in one sweep and hands it over to ',
        );
        if (t.torivirax === true) {
          text('the');
        } else {
          text('a');
        }
        html(
          " petite servant who's standing next to the nude and noticeably scarred warrior. She looks like a frightened deer, cornered by a pack of wolves. <br>" +
            '<br><strong>Ayden:</strong> ',
        );
        el('em', {}, () => {
          text(' ');
          if (t.torivirax === true) {
            text("Take this, Miss Helm. Tell the waiter I'm pleased. Finally he's acquired something decent. ");
          } else {
            text('Take this, sweetheart. This was more to my liking.');
          }
          text(' Alright, doll. Would you mind leave us alone for a minute?');
        });
        html('<br><br>');
        if (t.torivirax === true) {
          html("<strong>Tori:</strong> <em>Yes, of course, Sir. I'll go prepare your poultices.</em>");
        } else {
          html('<strong>Girl:</strong> <em>O… Of course, Sir.</em>');
        }
        html(
          '<br><br> The man then turns to you with a forced smile: <br><br><em>' +
            "Haha. Yeah. You should be honored. … Few people get this opportunity. Anyway… I'm always open for suggestions. If you can pay. I'm not in Ikaanos to do voluntary work, or save distressed damsels from raiders like some pansy-faced teenage boy who thinks he's the hero of this God-forsaken world. What I say I want is what I get. Okay?  </em>" +
            ' ',
        );
        s.adpos = 0;
        text(' ');
        t.stopay = true;
        text(' ');
      }
      text(' ');
      if (t.stopay !== true) {
        html(
          ' Ayden is a daily customer at Virax Springs and you find him sitting next to one of the secluded pools down in the basement. <br>' +
            '<br>',
        );
        if (t.npc.masterlove <= 49) {
          html(
            ' He is a mercenary of high renown. The details about him are scarce but Ayden is clad in a high-tech suit of armor that people say help him with an injury he had when he first started his life as a gun for hire. Though he had no choice in that life as his parents sold him off as a child soldier. Rumors say that he takes his daily baths at Virax Springs to help with the healing of his scarred skin. <br>' +
              '<br>',
          );
        }
        text(' ');
      }
      text(' ');
      if (s.firstay === undefined) {
        text(' ');
        if (t.torivirax === true) {
          html(
            " A slim-waisted girl serves Ayden an amber-colored drink just when you step into the room he's occupying. <br>" +
              '<br>',
          );
          s.pic = 2;
          html("<strong>Ayden:</strong> <em>Alright, doll. I hope the whiskey's stronger this time.</em><br><br>");
        } else {
          html(' He looks up at you with weary eyes as you approach him: <br><br><em> Can I help you, Sir? </em> ');
        }
        text(' ');
        t.talkay = true;
        text(' ');
        s.firstay = 1;
        text(' ');
        t.noret = true;
        text(' ');
        t.noh = true;
        text(' ');
        t.nogear = true;
        text(' ');
      }
      text('  ');
    }
    text(' ');
    if (t.npc.girlid === 32) {
      html(
        "  You're viewing a petite, Asian girl who's currently occupying a tent in a large traveler's camp at Kasey's Park. While the girl's frame would suggest she's nothing but a docile household servant, her eyes tell a completely different story. <br>" +
          '<br>' +
          " She's carved herself a temporary home among fallen cement blocks and jarring bushes next to what's left of the great wall of Ikaanos. Her deplorable abode shares the same sadness as the look on her face. <br>" +
          '<br>',
      );
      el('strong', {}, () => {
        show(t.npc.girlname, '_npc.girlname');
        text(':');
      });
      el('em', {}, () => {
        text(' ');
        if (t.ran4 === 1) {
          text('Kensei? How may I be of service?');
        }
        text(' ');
        if (t.ran4 === 2) {
          text(' ');
          if (t.masterlove >= 60) {
            text('Oh, Mr. ');
            show(s.pcLastName, '$pcLastName');
            text(' – san! Are you in need of my humble services again?');
          } else {
            text('How can I help you? Need an extra shotgun by your side?');
          }
          text(' ');
        }
        text(' ');
        if (t.ran4 === 3) {
          if (t.npc.masterlove >= 60) {
            text(
              "Oh, Mister! I've missed you, Sir. You need the presence of my body again? I'm ready whenever you are.",
            );
          } else {
            text('Yes? How may I be of service, sensei?');
          }
          text(' ');
        }
        text(' ');
        if (t.ran4 >= 4) {
          text('How may I assist you, Sir?');
        }
        text(' ');
      });
      text('  ');
    }
    text(' ');
    if (t.npc.girlid === 35) {
      text('  ');
      if (s.ownkelly === 0) {
        text(' ');
        if (s.adpos === 0 && s.adpos2 === 0) {
          text(' ');
          s.pic = 1;
          text(' ');
          t.speblock = true;
          t.noret = true;
          t.noreturn = true;
          html(
            " You're viewing the young woman that was just captured by one of your mercenaries as she tried to break into the main building. She's holding her hands in a combat-ready position, even though your guard has disarmed her. <br>" +
              '<br><strong>Woman:</strong> <em>' +
              "Hey. Don’t take this personal, okay. I'm just looking for something. I… ehm, thought this place was deserted.</em>" +
              ' ',
          );
        }
        text(' ');
        if (s.adpos === 1 && s.adpos2 === 0) {
          text(' ');
          t.noh = true;
          html(
            ' <strong>You:</strong> <em>' +
              "Well, you got that wrong. This place is more alive than ever. What were you looking for? … I can't stress enough the importance of honesty here.</em>" +
              '<br><br><strong>Kelly:</strong> <em>' +
              "Okay. Ehm, first, to steer this conversation into a more pleasant atmosphere, let me present myself. Name's Kelly, Kelly McTierney. I was just doing an investigation and not a burglar attempt. This place of yours, it was…</em>" +
              '<br><br><strong>Your Guard:</strong> <em>' +
              "Then why are you carryin' a convict's tattoo on that pretty neck of yours?</em><br><br>" +
              " A curtain of fear falls over Kelly's face, even if she manages to respond with a controlled voice: <br>" +
              '<br>',
          );
          el('em', {}, () => {
            text(
              'That\'s in the past. Okay? Now listen. Please. This place was once occupied by a man called "The Lembar Wizard". I think he was one of your ancestors. Hansor ',
            );
            show(s.pcLastName, '$pcLastName');
            html(
              '. He wasn\'t a real wizard but still a very "exotic" person, indulging in Pre-Severance things that no person alive today could wrap their head around. Just a few years ago, this place was a ruin, seemingly abandoned. I… I never intended to break into a legally occupied household. I thought you were a warlord that temporarily used this place as his headquarters.  <br>' +
                '<br>' +
                " I was just looking around. See if I could find something interesting from the old wizard. That's all. ",
            );
          });
          text(' ');
          t.speblock = true;
          t.noret = true;
          t.noreturn = true;
          text(' ');
        }
        text(' ');
        if (s.adpos2 === 1) {
          text(' ');
          t.noh = true;
          html(
            ' <strong>You:</strong> <em>' +
              "Well, Miss Kelly, you're a convict caught in the act by a prominent landlord. <br><br>" +
              'With the power vested in me by the magistrate of Hamilton Square, I hereby declare you my slave.  <br>' +
              '<br>' +
              " Guard! Take her to the dungeon and search through her clothes. I'll be with you later. This body will be put to use. Trust me. </em>" +
              "<br><br><strong>Kelly:</strong> <em>You fucking bastard! You'll regret this!</em><br><br><br>" +
              '<div class="blink_me"><center><strong>Roaming NPC location added (Redhaven)!</strong></center></div>' +
              '<br><br><strong> x1 Combat knife added to Inventory!<br> x1 9mm Pistol added to Inventory!<br>' +
              ' x12 9mm ammo added to Inventory!<br> x5 Food rations added to Inventory!<br>' +
              ' x2 Merchandise added to Inventory!<br> $455 added to Inventory! </strong> ',
          );
          t.npc.weapon = 'none';
          text(' ');
          t.npc.meleeweapon = 'fists';
          text(' ');
          s.ownknife += 1;
          text(' ');
          s.ownpistol += 1;
          text(' ');
          s.a9mm += 12;
          text(' ');
          s.foodstuff += 5;
          text(' ');
          s.swag += 2;
          text(' ');
          s.cash += 455;
          text(' ');
          t.npc.masterlove = 10;
          text(' ');
          t.npc.scarefactor = 5;
          text(' ');
          t.npc.salary = 0;
          text(' ');
          s.ownkelly = 1;
          text(' ');
        }
        text(' ');
        if (s.adpos2 === 2) {
          text(' ');
          t.noh = true;
          text(' ');
          s.pic = 4;
          html(
            ' <strong>You:</strong> <em>' +
              "Alright, Kelly. This is not looking good. You're a convict, caught in the act by one of Redhaven's prominent landholders. That gives me the right to either enslave or execute you. You know that, right? <br>" +
              '<br>' +
              "But I have a much nicer suggestion. I'm in need of mercenaries. If you enter my household as a soldier-servant, I'll forget this debacle ever happened. What do you say? Or maybe you'd prefer the other option instead?</em>" +
              '<br><br>' +
              ' Kelly looks at the gun held by one of your guards before turning her exotic eyes toward you again.<br>' +
              '<br><strong>Kelly:</strong> <em>' +
              "Don’t have much choice, do I? I guess it's a fair… deal. Jobs have been pretty scarce lately anyway. Okay, Sir. I'm ready. Where's my bunk?</em>" +
              '<br><br><div class="blink_me"><center><strong>Roaming NPC location added (Redhaven)!</strong>' +
              '</center></div>',
          );
          t.npc.salary = 40;
          t.npc.salarynow = 40;
          t.npc.status = 4;
          s.ownkelly = 1;
        }
        text(' ');
      } else {
        text(' ');
        el('strong', {}, () => {
          show(t.npc.girlname, '_npc.girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (t.npc.masterlove <= 20) {
            text(' ');
            if (t.rand2 === 1) {
              text('Yes? What the fuck do you want?');
            }
            text(' ');
            if (t.rand2 === 2) {
              text('Yeah, asshole?');
            }
            text(' ');
            if (t.rand2 === 3) {
              text('What the hell do you want?');
            }
            text(' ');
          } else {
            text(' ');
            if (t.rand2 === 1) {
              text('Yes, Sir?');
            }
            text(' ');
            if (t.rand2 === 2) {
              text("Something's happening?");
            }
            text(' ');
            if (t.rand2 === 3) {
              text("Yeah? What's up?");
            }
            text(' ');
          }
          text(' ');
        });
        text('  ');
      }
      text('  ');
    }
    text('  ');
  }
  text(' ');
  if (s.givecash >= 1) {
    text('  You provide ');
    show(t.npc.girlname, '_npc.girlname');
    if (t.npc.girlid === 13) {
      text("'s clinic");
    }
    text(' with a generous amount of silver dollar coins. ');
    if (t.npc.masterlove <= 69) {
      html('<br><br>');
      if (t.npc.sex === 0) {
        text('Her');
      } else {
        text('His');
      }
      html(' <strong>Affection (+1)</strong> toward you has increased! ');
      t.npc.masterlove += 1;
      text(' ');
    }
    text(' ');
    if (t.npc.happiness <= 69) {
      html('<br><br>');
      show(t.npc.girlname, '_npc.girlname');
      html("'s <strong>Happiness (+1)</strong> has increased! ");
      t.npc.happiness += 1;
      text(' ');
    }
    text(' ');
    delete s.givecash;
    text(' ');
  }
  text(' ');
  if (t.npc.girlid === 26) {
    text('   ');
    if (s.quest_tut === 1) {
      text(' ');
      s.pic = 16;
      text(' ');
      t.noh = true;
      text(' ');
      t.speblock = true;
      html(
        " Beside a large carnival tent, nestled among a thicket of haal-trees in southern Redhaven Market, you find Ansel Motte, an old friend from the days when life's troubles rarely lasted more than a few hours. <br>" +
          '<br><strong>Ansel: </strong>',
      );
      el('em', {}, () => {
        text('Hey, ');
        show(s.pcFirstName, '$pcFirstName');
        html(
          "! Fuck, it's good to see you, man! What've you been up to? Oh, and by the way... I heard about your brother. Sorry, dude. Probably got himself tangled up with one girl too many. (Laughter) You can never trust a woman, believe me! Hell, that's how I ended up living in this shit-hole myself. But things are finally looking up for old Ansel. That's the Moon-honest truth! <br>" +
            '<br> Anyway, enough about me. What can I do for you?',
        );
      });
      el('em', {}, () => {
        text(' ');
        s.missiontake = true;
        text(' ');
      });
    }
    text(' ');
    if (s.quest_tut === 2) {
      text(' ');
      t.noh = true;
      text(' ');
      s.pic = 0;
      html(
        ' <strong>You:</strong> <em>' +
          "To be honest, I feel a little lost. Everything's so new around here, and I barely know anything about this part of Redhaven.</em>" +
          '<br><br><strong>Ansel:</strong> ',
      );
      el('em', {}, () => {
        text(
          "Hey, brother, you've come to the right man! Friends forever, right? Remember how we used to say that back in the day? ",
        );
        if (s.masterage <= 24) {
          text(
            "Well, you did, anyway! (Laughter) I'm a decade older than you, remember? But I've always liked hangin' around younger folks. Just how I am, I guess.",
          );
        }
        html(
          '<br><br>' +
            " Alright, first things first. And this is the most important lesson you'll ever learn out here, so listen carefully. <strong>" +
            'Never do anything alone.</strong>' +
            " Unless you're a Black Guard or so damn well-equipped that a raider couldn't scratch you with an assault rifle. Surviving in this city is all about having friends. People you can trust to watch your back. Always keep a couple of wingmen close when you're heading into a fight. And when you're not out cracking skulls, they can serve as guards, janitors or just good company in that fancy mansion of yours. <br>" +
            '<br>' +
            " And lucky for you, you've already got me! (Wide smile) Good old-Ikaanian stock, through and through. You know you can always count on your buddy Ansel. Just give me a place in your household, and let's get this show on the road. You and me, brother. We're gonna rule Redhaven together!",
        );
      });
      html('<br><br>');
      include('Journal');
      text(' ');
    }
    text(' ');
    if (s.quest_tut >= 6) {
      text(' ');
      if (s.descroll === 1) {
        text('Ansel is currently inside his pavilion.');
      }
      text(' ');
      if (s.descroll === 2) {
        text('Ansel greets you with a wry smile on his face.');
      }
      text(' ');
      if (s.descroll === 3) {
        text('You catch your friend going through some unsorted belongings at the backside of his large tent. ');
      }
      html('<br><br>');
      el('strong', {}, () => {
        show(t.npc.girlname, '_npc.girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.npc.daysa <= 2) {
          text(' ');
          if (t.rand2 === 1) {
            text('Yeah? Settled at that big mansion of yours?');
          }
          text(' ');
          if (t.rand2 === 2) {
            text("I sure could call that new place of yours my home too. How's it going?");
          }
          text(' ');
          if (t.rand2 === 3) {
            text('Hey, brother!');
          }
          text(' ');
        } else {
          text(' ');
          if (t.npc.masterlove >= 10 && t.npc.scarefactor <= 2) {
            text(' ');
            if (t.rand2 === 1) {
              text("Yeah, what's up?");
            }
            text(' ');
            if (t.rand2 === 2) {
              text("You, homie. What's happening?");
            }
            text(' ');
            if (t.rand2 === 3) {
              text('My friend! Welcome!');
            }
            text(' ');
          } else {
            text(' ');
            if (t.rand2 === 1) {
              text('What the hell is it, asshole?');
            }
            text(' ');
            if (t.rand2 === 2) {
              text('Yeah, asshole? ');
            }
            text(' ');
            if (t.rand2 === 3) {
              text('What the hell do you want?');
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
      });
      text(' ');
    }
    text('  ');
  }
  text(' ');
  if (t.npc.girlid === 38) {
    text('  ');
    if (s.back_sold >= 3) {
      text(' ');
      if (s.descroll === 1) {
        text(
          'You find Lt. Corso, your old friend from The Border Wars, standing in one of the workshops underneath the Helgund storage area.',
        );
      }
      text(' ');
      if (s.descroll === 2) {
        text(
          'Lt. Corso, your old brother-in-arms, is currently guarding the Helgund silo – an Aesir outpost in Westside. He breaks out in a warm smile when he notices you.',
        );
      }
      text(' ');
      if (s.descroll === 3) {
        text(
          'Right now, Lt. Corso has stationed himself inside his small apartment, next to the Helgund silo, which he has volunteered to guard due to his affiliation with the Aesir. ',
        );
      }
      html('<br><br>');
      el('strong', {}, () => {
        show(t.npc.girlname, '_npc.girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.rand2 === 1) {
          text('Ha! Captain ');
          show(s.pcLastName, '$pcLastName');
          text(', what an honor. How can I help you?');
        }
        text(' ');
        if (t.rand2 === 2) {
          text('Captain! Welcome to my humble area of influence (smile). ');
          if (s.days <= 2) {
            text('I heard about that old house you inherited. Congratulations.');
          }
          text(' Very good to see you. Got anything planned?');
        }
        text(' ');
        if (t.rand2 === 3) {
          text('Captain ');
          show(s.pcLastName, '$pcLastName');
          text('. Are you out hunting wrool cats again? Just kidding. How are you, brother?');
        }
        text(' ');
      });
      text(' ');
    } else {
      html(
        ' You find the (locally) renowned Lt. Corso casually patrolling around the Helgund silo, an Aesir outpost in Westside Heights. <br>' +
          '<br>',
      );
      el('strong', {}, () => {
        show(t.npc.girlname, '_npc.girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.rand2 === 1) {
          text('Yes, Sir? How can I help you?');
        }
        text(' ');
        if (t.rand2 === 2) {
          text('How may I help you?');
        }
        text(' ');
        if (t.rand2 === 3) {
          text('Good day (polite smile).');
        }
        text(' ');
      });
      text(' ');
    }
    text('  ');
  }
  text(' ');
  if (t.npc.girlid === 39) {
    text('  ');
    if (s.quest_aria >= 99 && s.firstclea === undefined) {
      html(
        " You find Clea Vallas, one of Ikaanos' most renowned bounty hunters, sitting at a table in the furthest corner of The Orient. <br>" +
          "<br> The woman's cold eyes fix themselves at you as you approach her: ",
      );
    } else {
      text(' ');
      if (s.descroll === 1) {
        text('You find Clea at her usual table, enjoying a faun fish salad.');
      }
      text(' ');
      if (s.descroll === 2) {
        text("You catch Clea at the bar, where she's ordering an iced ginger ale.");
      }
      text(' ');
      if (s.descroll === 3) {
        text('Clea is sitting at her usual table at The Orient, looking out through a window.');
      }
      text(' ');
    }
    html('<br><br>');
    el('strong', {}, () => {
      show(t.npc.girlname, '_npc.girlname');
      text(':');
    });
    text(' ');
    el('em', {}, () => {
      text(' ');
      if (s.quest_aria >= 99 && s.firstclea === undefined) {
        text(' ');
        s.firstclea = true;
        text(' Ah. The Breaker of The Swallow himself. What an honor. ');
      } else {
        text(' ');
        if (t.npc.daysa <= 1) {
          text(' ');
          if (t.rand2 === 1) {
            text('Yes?');
          }
          text(' ');
          if (t.rand2 === 2) {
            text('How can I help you?');
          }
          text(' ');
          if (t.rand2 === 3) {
            text('You look lost (smile).');
          }
          text(' ');
        } else {
          text(' ');
          if (t.npc.masterlove >= 10 && t.npc.scarefactor <= 2) {
            text(' ');
            if (t.rand2 === 1) {
              text('Mr. ');
              show(s.pcLastName, '$pcLastName');
              text('. We meet again.');
            }
            text(' ');
            if (t.rand2 === 2) {
              text("Ah, it's you. What do you want (smile)?");
            }
            text(' ');
            if (t.rand2 === 3) {
              text('Ah. A familiar face. Please, sit.');
            }
            text(' ');
          } else {
            text(' ');
            if (t.rand2 === 1) {
              text('What?');
            }
            text(' ');
            if (t.rand2 === 2) {
              text('What do you want, Mr. ');
              show(s.pcLastName, '$pcLastName');
              text('?');
            }
            text(' ');
            if (t.rand2 === 3) {
              text('(Long sigh) Can I… help you?!');
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
    });
    text('  ');
  }
  text(' ');
  if (t.npc.girlid === 40) {
    text('  ');
    if (s.descroll === 1) {
      text('You find Lt. Skye sitting in one of the bars.');
    }
    text(' ');
    if (s.descroll === 2) {
      text("You catch Lt. Skye as she's heading out from one of the VR rooms-");
    }
    text(' ');
    if (s.descroll === 3) {
      text("You stumble upon Lt. Skye as she's having a conversation with one of the barkeepers.");
    }
    html('<br><br>');
    el('strong', {}, () => {
      show(t.npc.girlname, '_npc.girlname');
      text(':');
    });
    text(' ');
    el('em', {}, () => {
      text(' ');
      if (t.npc.daysa <= 1) {
        text(' ');
        if (t.rand2 === 1) {
          text("Hey! I'm ready to sign in if you can muster what I demand.");
        }
        text(' ');
        if (t.rand2 === 2) {
          text('Ready anytime, Captain.');
        }
        text(' ');
        if (t.rand2 === 3) {
          text("Just show the gold and I'm ready (smile).");
        }
        text(' ');
      } else {
        text(' ');
        if (t.npc.masterlove >= 10 && t.npc.scarefactor <= 2) {
          text(' ');
          if (t.rand2 === 1) {
            text('Well. Back up here again? Having second thoughts about dismissing me?');
          }
          text(' ');
          if (t.rand2 === 2) {
            text('Why are you here? I thought I was too expensive?');
          }
          text(' ');
          if (t.rand2 === 3) {
            text('Well, well, if it isn’t Mr. ');
            show(s.pcLastName, '$pcLastName');
            text('.');
          }
          text(' ');
        } else {
          text(' ');
          if (t.rand2 === 1) {
            text('What the frakk do you want?');
          }
          text(' ');
          if (t.rand2 === 2) {
            text('Yeah?');
          }
          text(' ');
          if (t.rand2 === 3) {
            text('Oh, fuck. You. Yeah, what is it?');
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
    });
    text('  ');
  }
  text(' ');
  if (t.npc.girlid === 41) {
    text('  ');
    if (s.descroll === 1) {
      text('You find Miss Borsow inside one of the small chambers behind the bar.');
    }
    text(' ');
    if (s.descroll === 2) {
      text('You catch Miss Borsow doing some cleaning duties up in the attic.');
    }
    text(' ');
    if (s.descroll === 3) {
      text('You catch Valerie talking to some off-duty floor crawlers in a room adjacent to the main hall.');
    }
    html('<br><br>');
    el('strong', {}, () => {
      show(t.npc.girlname, '_npc.girlname');
      text(':');
    });
    text(' ');
    el('em', {}, () => {
      text(' ');
      if (t.npc.daysa <= 1) {
        text(' ');
        if (t.rand2 === 1) {
          text("Hello. Yeah, I'm ready.");
        }
        text(' ');
        if (t.rand2 === 2) {
          text('Ready anytime, M… master.');
        }
        text(' ');
        if (t.rand2 === 3) {
          text("Just say the word and I'll get my stuff.");
        }
        text(' ');
      } else {
        text(' ');
        if (t.npc.masterlove >= 10 && t.npc.scarefactor <= 2) {
          text(' ');
          if (t.rand2 === 1) {
            text('Oh, ');
            show(s.pcFirstName, '$pcFirstName');
            text('. Very pleasant to see you.');
          }
          text(' ');
          if (t.rand2 === 2) {
            text('Hello, Sir, welcome back.');
          }
          text(' ');
          if (t.rand2 === 3) {
            text("Welcome to Furry's Tavern, Mr. ");
            show(s.pcLastName, '$pcLastName');
            text('. You want me back?');
          }
          text(' ');
        } else {
          text(' ');
          if (t.rand2 === 1) {
            text('Oh. You. What?');
          }
          text(' ');
          if (t.rand2 === 2) {
            text('(Fake smile) Hello, Sir.');
          }
          text(' ');
          if (t.rand2 === 3) {
            text(
              '(Fake smile, trembling voice) H… Hello. Please. I… I feel better here. Don’t take me back to that hellhole.',
            );
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
    });
    text('  ');
  }
  text(' ');
  if (t.npc.girlid === 42) {
    html(
      "  You find Tori down in the basement of Virax Springs, where she's idling in a small, windowless chamber.  <br>" +
        '<br>',
    );
    el('strong', {}, () => {
      show(t.npc.girlname, '_npc.girlname');
      text(':');
    });
    text(' ');
    el('em', {}, () => {
      text(' ');
      if (t.npc.daysa <= 1) {
        text(' ');
        if (t.rand2 === 1) {
          text("I can't wait to leave this place.");
        }
        text(' ');
        if (t.rand2 === 2) {
          text("I won't be missing this place anytime soon.");
        }
        text(' ');
        if (t.rand2 === 3) {
          if (s.npc.av1.state >= 1) {
            text("I'm ready. Can't wait until I'm back with my sister.");
          } else {
            text('I really hate this room. Are we going?');
          }
        }
        text(' ');
      } else {
        text(' ');
        if (t.npc.masterlove >= 10 && t.npc.scarefactor <= 2) {
          text(' ');
          if (t.rand2 === 1) {
            text('xx');
          }
          text(' ');
          if (t.rand2 === 2) {
            text('xx');
          }
          text(' ');
          if (t.rand2 === 3) {
            text('xx');
          }
          text(' ');
        } else {
          text(' ');
          if (t.rand2 === 1) {
            text('xx');
          }
          text(' ');
          if (t.rand2 === 2) {
            text('xx');
          }
          text(' ');
          if (t.rand2 === 3) {
            text('xx');
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
    });
    text('  ');
  }
  text(' ');
  if (t.npc.girlid === 43) {
    text('  ');
    if (s.descroll === 1) {
      text('You catch Eve in one of the many adjacent compartment rooms in the upper decks.');
    }
    text(' ');
    if (s.descroll === 2) {
      text("You catch Eve as she's about to service an ex-rebel engineer with some refreshments.");
    }
    text(' ');
    if (s.descroll === 3) {
      text("You catch Eve helping out repainting one of ex-Chancellor Mordeceai's many rooms.");
    }
    html('<br><br>');
    el('strong', {}, () => {
      show(t.npc.girlname, '_npc.girlname');
      text(':');
    });
    text(' ');
    el('em', {}, () => {
      text(' ');
      if (t.npc.daysa <= 1) {
        text(' ');
        if (t.rand2 === 1) {
          text("Oh, hello, warlord. Whenever you're ready.");
        }
        text(' ');
        if (t.rand2 === 2) {
          text('Great Warlord of Ikaanos, I am humbled by your presence.');
        }
        text(' ');
        if (t.rand2 === 3) {
          text('Great Warlord of Ikaanos, thanks for… saving us.');
        }
        text(' ');
      } else {
        text(' ');
        if (t.npc.masterlove >= 10 && t.npc.scarefactor <= 2) {
          text(' ');
          if (t.rand2 === 1) {
            text('Hello again. You need me?');
          }
          text(' ');
          if (t.rand2 === 2) {
            text("I've missed you, warlord. How can I help?");
          }
          text(' ');
          if (t.rand2 === 3) {
            text('Mr. ');
            show(s.pcLastName, '$pcLastName');
            text('. An honor.');
          }
          text(' ');
        } else {
          text(' ');
          if (t.rand2 === 1) {
            text('Yeah?');
          }
          text(' ');
          if (t.rand2 === 2) {
            text('What do you want, Warlord?');
          }
          text(' ');
          if (t.rand2 === 3) {
            text('Yes, Warlord?');
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
    });
    text('  ');
  }
  text(' ');
  if (t.npc.girlid === 44) {
    text(' ');
    if (t.ionaspec === true) {
      html(
        ' <strong>Iona:</strong> <em>' +
          "Again, really, really sorry. I'll be the best maid ever, okay? I'll pay you back. And forget about that extra salary I mentioned.</em>" +
          ' ',
      );
    } else {
      text('  ');
      if (s.descroll === 1) {
        text("You catch Iona reading some old magazines in one of USS Seneca's req rooms.");
      }
      text(' ');
      if (s.descroll === 2) {
        text('You ask for Iona and find her sitting in one of the booths close to the req rooms.');
      }
      text(' ');
      if (s.descroll === 3) {
        text(
          "You're able to track down Iona to one of Mordecai's old observation rooms, where she's looking out over the surface of Raana.",
        );
      }
      html('<br><br>');
      el('strong', {}, () => {
        show(t.npc.girlname, '_npc.girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.npc.daysa <= 1) {
          text(' ');
          if (t.rand2 === 1) {
            text(
              "Oh. It's you. Yes. I've agreed to become your servant. Thanks for saving me. Tell me when it's time to head down.",
            );
          }
          text(' ');
          if (t.rand2 === 2) {
            text("I've understood I'm under your dominion now. Just say the word and I'll get my things.");
          }
          text(' ');
          if (t.rand2 === 3) {
            text('Oh, Lord ');
            show(s.pcLastName, '$pcLastName');
            text(". I am under your dominion now. I'm ready anytime.");
          }
          text(' ');
        } else {
          text(' ');
          if (t.npc.masterlove >= 10 && t.npc.scarefactor <= 2) {
            text(' ');
            if (t.rand2 === 1) {
              text('I miss the surface. Just tell me when you need me back.');
            }
            text(' ');
            if (t.rand2 === 2) {
              text("Oh, it's you. I had some things to take care of up here but I'm ready to go back anytime.");
            }
            text(' ');
            if (t.rand2 === 3) {
              text('Hello, Sir. How can I help you?');
            }
            text(' ');
          } else {
            text(' ');
            if (t.rand2 === 1) {
              text('WHAT?');
            }
            text(' ');
            if (t.rand2 === 2) {
              text('Oh, no. What is it?');
            }
            text(' ');
            if (t.rand2 === 3) {
              text('Yes?');
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
      });
      text('  ');
    }
    text(' ');
  }
  text(' ');
  if (t.npc.girlid === 45) {
    html(
      "  Stacey is currently occupying a small apartment on River Street. You know she's working part-time as a lecturer over at The Academy, specializing in History and Raanic Geography. <br>" +
        '<br>',
    );
    if (s.descroll === 1) {
      text("You catch the girl as she's assessing a large batch of tests that the professors are too lazy to grade.");
    }
    text('  ');
    if (s.descroll === 2) {
      text(
        "You catch the young woman as she's studying an old map of Ikaanos – for purposes that you suspect are not related to her assignment at The Academy.",
      );
    }
    text(' ');
    if (s.descroll === 3) {
      text("You catch the girl as she's standing next to a window, looking out over the quiet streets of Whitehaven.");
    }
    html('<br><br>');
    el('strong', {}, () => {
      show(t.npc.girlname, '_npc.girlname');
      text(':');
    });
    text(' ');
    el('em', {}, () => {
      text(' ');
      if (t.npc.daysa <= 1) {
        text(' Ah, Mr. ');
        show(s.pcLastName, '$pcLastName');
        text('. How can I assist you? ');
      } else {
        text(' ');
        if (t.npc.masterlove >= 10 && t.npc.scarefactor <= 2) {
          text(' ');
          if (t.rand2 === 1) {
            text('Hello ');
            show(s.pcFirstName, '$pcFirstName');
            text(
              ". Oh, please, Gods, save me from this place. That Mr. Ackleton just across the street is really creepy. He wants me to come work for him. Won't leave me alone.",
            );
          }
          text(' ');
          if (t.rand2 === 2) {
            text('Hello. What are you doing in these parts? (smile)');
          }
          text(' ');
          if (t.rand2 === 3) {
            text('Hello, ');
            show(s.pcFirstName, '$pcFirstName');
            text('. Everything going well down in Redhaven?');
          }
          text(' ');
        } else {
          text(' ');
          if (t.rand2 === 1) {
            text('…What?');
          }
          text(' ');
          if (t.rand2 === 2) {
            text('(Long pause) Who let you in?');
          }
          text(' ');
          if (t.rand2 === 3) {
            text('…Yes?');
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
    });
    text('  ');
  }
  text(' ');
  if (t.npc.girlid === 46) {
    html(
      '  You catch Reece outside his newly acquired apartment in Redhaven – supplied by Abbot Roo in exchange for guard service. <br>' +
        '<br>',
    );
    if (s.descroll === 1) {
      text("He's currently going through his gear on the backside of the building.");
    }
    text(' ');
    if (s.descroll === 2) {
      text("Right now, he's sitting on the porch enjoying a bottle of ice-cold beer.");
    }
    text(' ');
    if (s.descroll === 3) {
      text('The man is currently reading a news magazine on the porch.');
    }
    html('<br><br>');
    el('strong', {}, () => {
      show(t.npc.girlname, '_npc.girlname');
      text(':');
    });
    text(' ');
    el('em', {}, () => {
      text(' ');
      if (t.npc.daysa <= 1) {
        text(' ');
        if (t.rand2 === 1) {
          text('Hey. Thanks again for rescuing me, Commander. Let me know if you need me.');
        }
        text(' ');
        if (t.rand2 === 2) {
          text('This place will do for now. Better than being chained up in a prisoner wagon.');
        }
        text(' ');
        if (t.rand2 === 3) {
          text("Hey! I'm ready anytime. And thanks again.");
        }
        text(' ');
      } else {
        text(' ');
        if (t.npc.masterlove >= 10 && t.npc.scarefactor <= 2) {
          text(' ');
          if (t.rand2 === 1) {
            text('Commander! You need my rifle?');
          }
          text(' ');
          if (t.rand2 === 2) {
            text('Mr. ');
            show(s.pcLastName, '$pcLastName');
            text("! You need me back in the mansion? I'm ready anytime.");
          }
          text(' ');
          if (t.rand2 === 3) {
            text('Commander ');
            show(s.pcLastName, '$pcLastName');
            text(". You want me back at the walls? I'm ready.");
          }
          text(' ');
        } else {
          text(' ');
          if (t.rand2 === 1) {
            text('Yeah, what is it?');
          }
          text(' ');
          if (t.rand2 === 2) {
            text('… What do you want?');
          }
          text(' ');
          if (t.rand2 === 3) {
            text('What?');
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
    });
    text('  ');
  }
  text(' ');
  if (t.npc.girlid === 47) {
    text('  ');
    if (s.quest_head <= 5) {
      show(t.npc.girlname, '_npc.girlname');
      text(' is currently occupying a small apartment room in the household of Abbot Roo.');
    } else {
      show(t.npc.girlname, '_npc.girlname');
      text(" is currently living in a small apartment room that she's renting from a Samaritan widow.");
    }
    html('<br><br>');
    el('strong', {}, () => {
      show(t.npc.girlname, '_npc.girlname');
      text(':');
    });
    text(' ');
    el('em', {}, () => {
      text(' ');
      if (t.npc.daysa <= 1) {
        text(' ');
        if (t.rand2 === 1) {
          text("Oh. I'm ready.");
        }
        text(' ');
        if (t.rand2 === 2) {
          text("I can't wait to get out of here.");
        }
        text(' ');
        if (t.rand2 === 3) {
          text('Hello, Sir.');
        }
        text(' ');
      } else {
        text(' ');
        if (t.npc.masterlove >= 10 && t.npc.scarefactor <= 2) {
          text(' ');
          if (t.rand2 === 1) {
            text('Oh, hello, you want me to return to your household?');
          }
          text(' ');
          if (t.rand2 === 2) {
            text("I'm ready to enter your service at any time, my Lord.");
          }
          text(' ');
          if (t.rand2 === 3) {
            text("Just say the word and I'll move back in.");
          }
          text(' ');
        } else {
          text(' ');
          if (t.rand2 === 1) {
            text('(Long silence). Oh… Hello.');
          }
          text(' ');
          if (t.rand2 === 2) {
            text('…Yes?');
          }
          text(' ');
          if (t.rand2 === 3) {
            text('Wh… What do you want?');
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
    });
    text('  ');
  }
  text(' ');
  if (t.npc.girlid === 48) {
    text('  ');
    if (s.quest_kansas === undefined) {
      text(' ');
      t.speblock = true;
      text(' ');
      s.pic = 1;
      text(' ');
      t.noh = true;
      text(' ');
      if (s.adpos === 0) {
        html(
          " It's easy to find Kansas Adler – a muscular, good-looking guy surrounded by an air of superiority that is as thin as Hakusan silk. The deeds and misdeeds produced by the son of The Chancellor are many and he's been a constant thorn in the side of his father for the last decade. <br>" +
            '<br>' +
            " The confident man looks up at you from the table he's sitting, surrounded by two lightly-dressed ship entertainers. <br>" +
            '<br><strong>Kansas:</strong> <em>How can I help you, brother? You seem lost?</em>  ',
        );
      }
      text(' ');
      if (s.adpos === 1) {
        html(' <strong>You:</strong> ');
        el('em', {}, () => {
          text(
            "Oh, not at all. You're exactly the man I was looking for. I came here to offer you an adventure. I'm a warlord down on the surface, the leader of House ",
          );
          show(s.pcLastName, '$pcLastName');
          html(
            ". We're in the middle of forming a new faction, which calls for experienced men.  <br><br>" +
              " The work would entail everything – questing for emeralds and artifacts in dark caverns, climbing mountains and attacking raider strongholds and defending our fortress against bandit attacks, crested by true camaraderie in our great hall, best drinks serviced by willing girls that'll make YOUR pleasure their top priority. <br>" +
              '<br> What do you say, Mr. Adler? ',
          );
        });
        html('<br><br>');
        if (s.mcpower >= 15) {
          el('center', {}, () => {
            el('div', { class: 'green tex18px' }, () => {
              text('Sufficient Power Value (');
              show(s.mcpower, '$mcpower');
              text('/15)!');
            });
          });
          html(
            "<br> Mr. Adler smiles like a child who's just heard the greatest story in his life. <br><br><strong>" +
              'Kansas Adler:</strong> <em>' +
              "I am actually available, a sword for hire, with many adventures under my belt, adventures both in bed and in deep, lizard-infected wildlands (confident laughter). And I believe I've heard your name before. Aren't you the Bane of The Swallow?</em>" +
              '<br><br><strong>You:</strong> <em>' +
              "That's me. … Good to hear, Mr. Adler. You won't be disappointed. </em><br><br><strong>" +
              'Kansas Adler:</strong> <em>' +
              "Alright, just tell me when you're ready. I require a relatively meager salary, as long as you provide me with the best comfort Ikaanos can offer.</em>" +
              ' ',
          );
          s.missiontake = true;
          text(' ');
          s.quest_kansas = 1;
          text(' ');
          delete t.speblock;
          text(' ');
        } else {
          el('center', {}, () => {
            el('div', { class: 'red tex18px' }, () => {
              text('Insufficient Power Value (');
              show(s.mcpower, '$mcpower');
              text('/15)!');
            });
          });
          html('<br><strong>Kansas Adler:</strong> ');
          el('em', {}, () => {
            text('(Laughter) Sorry, Mr. ');
            show(s.pcLastName, '$pcLastName');
            html(
              ", I have lots of fans who want nothing more than to become my comrade. I've never heard of you so I guess you're just here looking to bask in the glory of my presence – trying to impress me with a fancy tale about being a warlord.  <br>" +
                '<br>' +
                " I am however in need of a squire. Someone who'll serve me drinks and carry my tent while out on the road. It's hard labor, the pay's lousy, but I guarantee you an adventure that'll open up a completely new world, far away from the grease-monkey hole you share with fifteen other novice engineers here on USS Seneca. Because I assume you're a starship technician? I think I've seen you around here before. ",
            );
          });
          html("<br><br><strong>You:</strong> <em>Sorry, Mr. Adler. I'm not interested. Have a good day.</em> ");
        }
        text(' ');
      }
      text('  ');
    } else {
      text(' ');
      if (s.descroll === 1) {
        text('Kansas is currently enjoying the company of two starship entertainment girls.');
      }
      text(' ');
      if (s.descroll === 2) {
        text('Kansas is currently sitting on a table inside the req rooms, sipping on an exotic drink.');
      }
      text(' ');
      if (s.descroll === 3) {
        text('Kansas is currently being entertained by one of the waitresses in the req rooms of USS Seneca.');
      }
      html('<br><br>');
      el('strong', {}, () => {
        show(t.npc.girlname, '_npc.girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.npc.daysa <= 1) {
          text(' ');
          if (t.rand2 === 1) {
            text("I'll never say no to a good adventure.");
          }
          text(' ');
          if (t.rand2 === 2) {
            text('Miss Balial, another round over here!');
          }
          text(' ');
          if (t.rand2 === 3) {
            text('So, Mr. ');
            show(s.pcLastName, '$pcLastName');
            text(". I'm ready when you are.");
          }
          text(' ');
        } else {
          text(' ');
          if (t.npc.masterlove >= 10 && t.npc.scarefactor <= 2) {
            text(' (Irritated glare) ');
          } else {
            text(' ');
            if (t.rand2 === 1) {
              text("Oh, you're back again! You need my sword?");
            }
            text(' ');
            if (t.rand2 === 2) {
              text('Greetings, commander. Got any jobs for me?');
            }
            text(' ');
            if (t.rand2 === 3) {
              text('(Looks at you) Miss Balial, give this man a drink. Put it on my tab.');
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
      });
      text(' ');
    }
    text('   ');
  }
  text(' ');
  if (t.npc.girlid === 49) {
    html(
      " You're viewing a 40 mm Bofors machine gun unit, operated by two crewmen. <br><br><strong>" +
        'Crewman:</strong> ',
    );
    el('em', {}, () => {
      text('Ready anytime, ');
      show(s.mctitle, '$mctitle');
      text('.');
    });
    text(' ');
    t.warpoints = 0;
    text(' ');
    if (s.wopos === 22) {
      html('<br><br> Hiring this unit will cost you <strong>75 War Supplies</strong>! ');
    }
    text(' ');
  }
  text(' ');
  if (t.npc.girlid === 50) {
    text('  ');
    if (s.descroll === 1) {
      text('Ellen is currently occupying a corner table inside The Historic Inn.');
    }
    text(' ');
    if (s.descroll === 2) {
      text(
        'You find Ellen inside The Historic Inn, a quaint tavern open only for people that serve the knighted lords of Bellemme.',
      );
    }
    text(' ');
    if (s.descroll === 3) {
      text(
        'You catch Ellen sweeping the floor inside The Historic Inn, a local tavern run by the great Sir Embot Rosenwar, a knight appointed by The Baron of Bellemme.',
      );
    }
    html('<br><br>');
    el('strong', {}, () => {
      show(t.npc.girlname, '_npc.girlname');
      text(':');
    });
    text(' ');
    el('em', {}, () => {
      text(' ');
      if (t.npc.daysa <= 1) {
        text(' ');
        if (t.rand2 === 1) {
          text("Oh, hello, Sir. I'm ready anytime.");
        }
        text(' ');
        if (t.rand2 === 2) {
          if (s.descroll === 3) {
            text('(Panting) Oh, hello. Just finishing up here. Sweeping for meals (laughter). ');
          } else {
            text("Greetings, Sir. I'm ready to go if you've found an opening for me.");
          }
        }
        text(' ');
        if (t.rand2 === 3) {
          text('Ah, Mr. ');
          show(s.pcLastName, '$pcLastName');
          text('. How are you? You need me for something?');
        }
        text(' ');
      } else {
        text(' ');
        if (t.npc.masterlove >= 10 && t.npc.scarefactor <= 2 && t.npc.willpower >= 10) {
          text(' ');
          if (t.rand2 === 1) {
            text("Hello! I don’t know what happened but if you want me back I'm ready.");
          }
          text(' ');
          if (t.rand2 === 2) {
            text('Oh, hello. You need me back at the house?');
          }
          text(' ');
          if (t.rand2 === 3) {
            text("Hi. I've missed you. You need me again?");
          }
          text(' ');
        } else {
          text(' ');
          if (t.rand2 === 1) {
            text('What??');
          }
          text(' ');
          if (t.rand2 === 2) {
            text('What do you want?');
          }
          text(' ');
          if (t.rand2 === 3) {
            text('Yeah? (angry stare)');
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
    });
    text('  ');
  }
  text(' ');
  if (t.npc.girlid === 51) {
    text('  ');
    if (s.descroll === 1) {
      text(
        "You catch Louisiana Adler in the Republic Gardens, where she's studying one of the many strange statues brought here by explorers and imperial collectors.",
      );
    }
    text(' ');
    if (s.descroll === 2) {
      text(
        'You catch Louisiana inside her designated sleeping quarters, a three-room apartment with a great view over the Irendorian Sea.',
      );
    }
    text(' ');
    if (s.descroll === 3) {
      text(
        "You catch Louisiana inside her designated sleeping quarters, where she's currently studying some old books from the Republic Library.",
      );
    }
    html('<br><br>');
    el('strong', {}, () => {
      show(t.npc.girlname, '_npc.girlname');
      text(':');
    });
    text(' ');
    el('em', {}, () => {
      text(' ');
      if (t.npc.daysa <= 1) {
        text(' ');
        if (t.rand2 === 1) {
          text('So… about those "books". Ready to take me in?');
        }
        text(' ');
        if (t.rand2 === 2) {
          text("I can't wait to get out of here.");
        }
        text(' ');
        if (t.rand2 === 3) {
          text("Sorry about my brother. He's really… of a unique kind.");
        }
        text(' ');
      } else {
        text(' ');
        if (t.npc.masterlove >= 10 && t.npc.scarefactor <= 2) {
          text(' ');
          if (t.rand2 === 1) {
            text('Oh, hello, ');
            show(s.pcFirstName, '$pcFirstName');
            text('. Anything you need?');
          }
          text(' ');
          if (t.rand2 === 2) {
            text('Hello again. Got anything planned?');
          }
          text(' ');
          if (t.rand2 === 3) {
            text('Oh, God. You startled me. How can I help you?');
          }
          text(' ');
        } else {
          text(' (Sighs) Yes? ');
        }
        text(' ');
      }
      text(' ');
    });
    text('  ');
  }
  text(' ');
  if (t.npc.girlid === 53) {
    text('  ');
    if (s.descroll === 1) {
      text("You find Gabriel Arwent inside The Iron Chapel, where he's currently reading some history books.");
    }
    text(' ');
    if (s.descroll === 2) {
      text("You catch Sir Gabriel inside his austere sleeping quarters, where he's currently praying.");
    }
    text(' ');
    if (s.descroll === 3) {
      text("You find Sir Gabriel outside in the militia courtyard, where he's practicing his sword skills.");
    }
    html('<br><br>');
    el('strong', {}, () => {
      show(t.npc.girlname, '_npc.girlname');
      text(':');
    });
    text(' ');
    if (t.npc.daysa <= 1) {
      text(' ');
      el('em', {}, () => {
        text(' (French accent) Ah, Sir ');
        show(s.pcFirstName, '$pcFirstName');
        html(
          ". My new Ikaanian guide. I am looking forward to see what this city has to offer. (Laughs) Although let's hope we can avoid all of its carnal distractions. I am well aware of their power, trust me. Believe it or not but I was once a young squire who stayed at dark taverns and eyed the ungodly beautiful girls who roam these streets.   <br>" +
            '<br>' +
            ' We have more pressing things to do, however, even if I consider the corruption of this city to be one of my greatest enemies.  ',
        );
      });
      html("<br><br><strong>You:</strong> <em>I take it that you've fought that enemy before?</em><br><br>");
      el('strong', {}, () => {
        show(t.npc.girlname, '_npc.girlname');
        text(':');
      });
      html(
        ' <em>' +
          "Oh, yes, I have. Even if I am an Iron Knight, I would be a fool to ignore the weakness a young man is born with. It is God's trial; he pushes us through a never-ending steeplechase. It can either strengthen us or bring us ruin.</em>" +
          ' ',
      );
    } else {
      html(' <em>Deus Vult, brother! I am ready anytime to join your household again.</em> ');
    }
    text('  ');
  }
  text(' ');
  if (t.npc.girlid === 54) {
    text('  You catch Rhea inside her designated dorm room, where ');
    if (s.descroll === 1) {
      text("she's currently busy doing some household chores.");
    }
    text(' ');
    if (s.descroll === 2) {
      text("she's currently busy meditating.");
    }
    text(' ');
    if (s.descroll === 3) {
      text("she's currently reading a book.");
    }
    html('<br><br>');
    el('strong', {}, () => {
      show(t.npc.girlname, '_npc.girlname');
      text(':');
    });
    text(' ');
    el('em', {}, () => {
      text(' ');
      if (t.npc.daysa <= 1) {
        text(' ');
        if (t.npc.daysa <= 0) {
          t.rand2 = 3;
        }
        text(' ');
        if (t.rand2 === 1) {
          text("Brother. I'm ready. Just let me know and I'll get my things.");
        }
        text(' ');
        if (t.rand2 === 2) {
          text('I am very much looking forward joining your household, brother ');
          show(s.pcFirstName, '$pcFirstName');
          text('.');
        }
        text(' ');
        if (t.rand2 === 3) {
          if (s.rheatype >= 4) {
            text('Oh! Brother ');
            show(s.pcFirstName, '$pcFirstName');
            text(
              ". Thank you for showing me the way. I haven't told you this but it was your powerful hands that inspired me to march toward Arvannis. What we did there… what we accomplished… was nothing but the Lord's miracle. ",
            );
          } else {
            text('Brother ');
            show(s.pcFirstName, '$pcFirstName');
            text(
              ". (Long pause) I haven't told you this but it was you who inspired me to march toward Arvannis. The love and kindness you've shown… and what we accomplished… I believe it's all part of God's plan for me.",
            );
          }
          text(' I am ready to continue my work under you, as your squire and servant. ');
        }
        text(' ');
      } else {
        text(' ');
        if (t.npc.masterlove >= 10 && t.npc.scarefactor <= 2) {
          text(' ');
          if (t.rand2 === 1) {
            text('Brother ');
            show(s.pcFirstName, '$pcFirstName');
            text('. A pleasure. You need me?');
          }
          text(' ');
          if (t.rand2 === 2) {
            text('I am ready to return to Redhaven if you need me.');
          }
          text(' ');
          if (t.rand2 === 3) {
            text('Hello, brother. You want me back?');
          }
          text(' ');
        } else {
          text(' ');
          if (t.rand2 === 1) {
            text('(Disappointed look) Yes?');
          }
          text(' ');
          if (t.rand2 === 2) {
            text('(Long pause) You… you need me?');
          }
          text(' ');
          if (t.rand2 === 3) {
            text('What do you want?');
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
    });
    text('  ');
  }
  text(' ');
  if (t.npc.girlid === 55) {
    text('  ');
    show(t.npc.girlname, '_npc.girlname');
    html(" is currently holding up inside one of Odensborg's prison cells. <br><br>");
    el('strong', {}, () => {
      show(t.npc.girlname, '_npc.girlname');
      text(':');
    });
    text(' ');
    el('em', {}, () => {
      text(' ');
      if (t.npc.daysa <= 1) {
        text(' ');
        if (t.rand2 === 1) {
          text("I'm more trouble than I'm worth, ");
          if (s.masterage >= 45) {
            text('old man');
          } else {
            text('asshole');
          }
          text('.');
        }
        text(' ');
        if (t.rand2 === 2) {
          text("You don't know who you're dealing with.");
        }
        text(' ');
        if (t.rand2 === 3) {
          text('(Faint prayers) Oden, ge mig styrka att möta mitt öde…');
        }
        text(' ');
      } else {
        text(' ');
        if (t.npc.masterlove >= 10 && t.npc.scarefactor <= 2) {
          text(' ');
          if (t.rand2 === 1) {
            text("Oh, look who's back.");
          }
          text(' ');
          if (t.rand2 === 2) {
            text("What? You've changed your mind?");
          }
          text(' ');
          if (t.rand2 === 3) {
            text("Well, look who's here.");
          }
          text(' ');
        } else {
          text(' ');
          if (t.rand2 === 1) {
            text("Fuck you! I'm not going back!");
          }
          text(' ');
          if (t.rand2 === 2) {
            text("I'll never return to that retched household of yours.");
          }
          text(' ');
          if (t.rand2 === 3) {
            text("Guess they caught your little slave. (Smiles) But I'll run away again, trust me.");
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
    });
    text('  ');
  }
  text(' ');
  if (t.npc.girlid === 56) {
    text('  ');
    if (s.descroll === 1) {
      text('Kateryna is currently locked inside her small apartment on the top floor of the Wernadskiy mansion.');
    }
    text(' ');
    if (s.descroll === 2) {
      text('Kateryna is currently occupying the living room inside her apartment.');
    }
    text(' ');
    if (s.descroll === 3) {
      text('You find Kateryna in the library section of her small apartment.');
    }
    html('<br><br>');
    el('strong', {}, () => {
      show(t.npc.girlname, '_npc.girlname');
      text(':');
    });
    text(' ');
    el('em', {}, () => {
      text(' ');
      if (t.npc.daysa <= 1) {
        text(' ');
        if (t.rand2 === 1) {
          text("Hello, Sir. I'm ready to start my new life. Just give me the word.");
        }
        text(' ');
        if (t.rand2 === 2) {
          text('I feel like a caged dove in here. Please, let me go with you right away.');
        }
        text(' ');
        if (t.rand2 === 3) {
          text("I'm so happy you spoke with Grandmother. I can't stand this place anymore.");
        }
        text(' ');
      } else {
        text(' ');
        if (t.npc.masterlove >= 20 && t.npc.scarefactor <= 2) {
          text(' ');
          if (t.rand2 === 1) {
            text("I don’t know what happened but I'm ready to return.");
          }
          text(' ');
          if (t.rand2 === 2) {
            text('Oh, hello, Sir. You want me back?');
          }
          text(' ');
          if (t.rand2 === 3) {
            text('Are you here for me? ');
            if (t.npc.likesadist >= 90) {
              text("My body is ready to serve you, forever. Please, don't dismiss me again.");
            }
          }
          text(' ');
        } else {
          text(' ');
          if (t.rand2 === 1) {
            text('(Angry stare) Y… Yes? What do you want?');
          }
          text(' ');
          if (t.rand2 === 2) {
            text('(Fake smile) Oh. Hello. What is it?');
          }
          text(' ');
          if (t.rand2 === 3) {
            text("Oh, you found me… I don’t know if I'm ready to return. Things weren’t exactly as I imagined them.");
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
    });
    text('  ');
  }
  text(' ');
  if (t.npc.girlid === 999) {
    text('  ');
    if (s.descroll === 1) {
      text('xx');
    }
    text(' ');
    if (s.descroll === 2) {
      text('xx');
    }
    text(' ');
    if (s.descroll === 3) {
      text('xx');
    }
    html('<br><br>');
    el('strong', {}, () => {
      show(t.npc.girlname, '_npc.girlname');
      text(':');
    });
    text(' ');
    el('em', {}, () => {
      text(' ');
      if (t.npc.daysa <= 1) {
        text(' ');
        if (t.rand2 === 1) {
          text('xx');
        }
        text(' ');
        if (t.rand2 === 2) {
          text('xx');
        }
        text(' ');
        if (t.rand2 === 3) {
          text('xx');
        }
        text(' ');
      } else {
        text(' ');
        if (t.npc.masterlove >= 10 && t.npc.scarefactor <= 2) {
          text(' ');
          if (t.rand2 === 1) {
            text('xx');
          }
          text(' ');
          if (t.rand2 === 2) {
            text('xx');
          }
          text(' ');
          if (t.rand2 === 3) {
            text('xx');
          }
          text(' ');
        } else {
          text(' ');
          if (t.rand2 === 1) {
            text('xx');
          }
          text(' ');
          if (t.rand2 === 2) {
            text('xx');
          }
          text(' ');
          if (t.rand2 === 3) {
            text('xx');
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
    });
    text('  ');
  }
}
