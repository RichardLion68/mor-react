// Migrated from Twine passage "GirlDoEngine" (tags: nobr).
import { action, el, html, include, popup, random, s, setup, show, t, text, values } from '../../api';
import { addmins } from '../../widgets';

export const meta = { name: 'GirlDoEngine', tags: ['nobr'] };

export default function p_GirlDoEngine() {
  t.girlid = s.girlid;
  t.respect = s.respect;
  if (s.girlroll === 0) {
    s.girlroll = 1;
  }
  if (s.showethnu !== true) {
    text(' ');
    t.rand = random(1, 3);
    text(' ');
    if (t.rand === 1) {
      text(' ');
      addmins(6);
      text(' ');
      s.daycount += 1;
      text(' ');
    }
    text(' ');
  }
  text(' ');
  t.ran99 = random(1, 6);
  text(' ');
  s.descroll = random(1, 3);
  text(' ');
  if (s.girlphase === 1 && s.daycount <= 65) {
    text(' ');
    el('em', {}, () => {
      el('strong', {}, () => {
        show(s.girlname, '$girlname');
        text(' is currently sleeping.');
      });
    });
    text(' ');
    s.sleeps = true;
    text(' ');
  }
  text(' ');
  if (t.ariano === 1) {
    text(' ');
    if (s.girldo !== -99) {
      s.girldo = 1;
    }
    text(' ');
    t.stopall = true;
    text(' ');
    show(s.girlname, '$girlname');
    html(
      " is very reluctant to participate in anything that even remotely qualifies as a household chore. She looks uneasy, like there's something troubling her. <br>" +
        '<br>',
    );
    t.ran = random(1, 6);
    el('strong', {}, () => {
      show(s.girlname, '$girlname');
      text(':');
    });
    text(' ');
    el('em', {}, () => {
      text(' ');
      if (t.ran === 1) {
        text(
          "I barely know you, and I'm not interested in making your acquaintance. Okay? I have stuff to do, even if I'm in no position to do them right now. Please, just fucking let me go and do this world a favor, will you?",
        );
      }
      text(' ');
      if (t.ran === 2) {
        text("You would do this world a huge favor by just letting me go, okay? Raana's fate depends on it! ");
      }
      text(' ');
      if (t.ran === 3) {
        text(
          "Hey, I don’t know who you really are, but you're not turning me into an obedient fuck-toy okay? I got other stuff to do that are much more important. I just need some time to prepare myself and then I'll be out and away.",
        );
      }
      text(' ');
      if (t.ran === 4) {
        text("I only mean trouble, Sir, and you'd be better off by just letting me go. Understood?");
      }
      text(' ');
      if (t.ran === 5) {
        text(
          "Okay, what are you really planning to do to me? I'm of no use to you. I'll only bring you trouble. Trust me! You'd better just let me go. Right now!",
        );
      }
      text(' ');
      if (t.ran === 6) {
        text(
          "I don’t know what your plans are with me but let me tell you. It's not worth it. Okay? My advice is just to let me go. Right now. That'll save you a world of trouble.",
        );
      }
      text(' ');
    });
    html('<br><br>');
  }
  text(' ');
  if (s.aris === 1) {
    html(' <strong>You:</strong> ');
    el('em', {}, () => {
      text('Hey, hey, easy. Okay. We should set some things straight here');
      if (s.masterage >= 25) {
        text(', young lady');
      } else {
        text(' Aria');
      }
      html(
        ". First off, you cost me a fucking fortune. More than what most families earn for an entire lifetime here in Ikaanos. Second, you're now legally my slave, bound by a contract that strips you of all rights as a free woman. <br>" +
          '<br>' +
          " I'm not just gonna let you go. You understand that, right? The slave keeper told me you were a very smart girl so I reckon that you do.",
      );
    });
    html(
      '<br><br> Aria sighs and looks out through one of your windows before responding:  <br><br><em>' +
        "I fucking get it, okay. I guess you want something in return for your… investment. Because that's what I am to you, right? A nice feather in your cap.  <br>" +
        '<br>' +
        " You know what? I'm gonna make you a deal. I'll play this little game and stay with you for some time. Maybe a year or two… If you do me a favor. I'll mop your floors and ready your coffee in the morning. I'll walk with you to the Golden Dragon and sit there, laughing at your jokes. But you gotta do something in return. Something for me. Personally.</em>" +
        "<br><br><strong>You:</strong> <em>I'm listening.</em><br><br><strong>Aria:</strong> <em>" +
        "Help me rescue the Icarus Squad from the Corazon jungles. You know about them, right? Several of those brave soldiers were with me when we attacked The Mastersphere. The rest were captured during the raid against the Mayor's office down in Ikaanos.  <br>" +
        '<br>' +
        " Kill off all the guards, take no prisoners, and allow Icarus to escape into the jungles. If you do this, I'll play the role as your \"property\". (Long pause) At least think about it. I know you can muster the guns for the job. But trust me, I'll be a fucking bitch if you decide not to help me. So… it's a win-win situation, right? </em>" +
        '<br><br>',
    );
    include('Journal');
    text(' ');
    s.quest_aria = 3;
    text(' ');
    t.nono = true;
    text(' ');
    s.girldo = 1;
    text(' ');
  }
  text(' ');
  if (s.aris === 2) {
    html(
      ' <strong>You:</strong> <em>' +
        "Hey, shut the fuck up, bitch. You're mine, and you're staying here. I'm gonna teach you how to act as my little mistress if it so takes several years down in my dungeon. Is that clear?</em>" +
        '<br><br> Aria laughs out loud and shakes her head. <br><br><strong>Aria:</strong> <em>' +
        "Sorry, I didn’t know I was talking to one of Ikaanos' famous slave masters. You're a special crew, that goes without saying. Okay, asshole, let me talk in a language you're more familiar with. If you so much as try to get your hand inside my pants, I'll cut that hand off and pierce your eyes with my fingernails. All that's left is a miserable, blind asshole who can only jerk off with his left hand. Am I clear enough?</em>" +
        '<br><br><strong>You:</strong> <em>' +
        'Oh, yeah (laughter). I absolutely love breaking feisty little girls. The challenge alone is worth ten times what I gave for you.</em>' +
        '<br><br><strong>Aria:</strong> <em>' +
        "You know what? That big wealth of yours could actually take you a long way toward that goal. I have a proposition, if you're interested, asshole?</em>" +
        '<br><br><strong>You:</strong> <em>' +
        "Haha, of course. I'll enjoy listening to this. A slave bargaining with her Master. Speak.</em><br>" +
        '<br><strong>Aria:</strong> <em>' +
        "I know you'd better like me as a devout follower, walking behind you as we travel to the Golden Dragon. Everyone will see you – the breaker of Aria Bianchi – taking his prize out on Ikaanos' streets. This could happen earlier than what you might think. I'll be your maid, clean your house, laugh at your jokes and bring you coffee in your office. If you do one thing for me. Okay?</em>" +
        '<br><br><strong>You:</strong> <em>' +
        'This is great. Yeah, go on? How can I, the Slavemaster of Raana, break Aria in just a couple of days? Tell me the big secret.</em>' +
        '<br><br><strong>Aria:</strong> <em>' +
        "Alright. It goes like this. Help me rescue the Icarus Squad from the Corazon jungles. You know about them, right? Several of those brave soldiers were with me when we attacked The Mastersphere. The rest were captured during the raid against the Mayor's office down in Ikaanos.  <br>" +
        '<br>' +
        " Kill off all the guards, make Icarus escape into the jungles, let me talk to them, and I'll play the role as your… companion. At least think about it. I know you can muster the guns for the job. And trust me, I'll be a fucking bitch if you decide not to help me. So… it's a win-win situation, right, asshole? Also, the spoils of war from that camp should be more than enough to buy you back any lost ammo a thousand times. </em>" +
        '<br><br>',
    );
    include('Journal');
    s.quest_aria = 3;
    t.nono = true;
    s.girldo = 1;
    html('<br><br>');
    show(s.girlnames, '$girlnames');
    html(' <strong>Defiance (+3)</strong> has increased!');
    s.defcount += 3;
    text(' ');
  }
  text(' ');
  if (s.girlphase <= 2 && s.daycount >= 66 && s.girldo === -99 && t.stopall !== true) {
    text(' ');
    if (s.scarefactor <= 4) {
      text('  ');
      if (t.girlid === 208) {
        text(
          "You've just brought Miss Winton to your household after clearing her from her asset violations. She'll be busy exploring her new home for at least a couple of hours.",
        );
        t.girlidstop = true;
      }
      text(' ');
      if (t.girlid === 212 && s.ownadora === true) {
        html('Adora is currently busy exploring your new home. <br><br>');
        t.ranad = random(1, 4);
        html('<strong>Adora:</strong>');
        el('em', {}, () => {
          text(' ');
          if (t.ranad === 1) {
            text("There's a lot of stuff to clean up here, Master. I should start with the kitchen.");
          }
          text(' ');
          if (t.ranad === 2) {
            text(
              'I am… very happy that you decided to take me with you to your new place. This feels almost like a castle.',
            );
          }
          text(' ');
          if (t.ranad === 3) {
            text(
              'I am ready to resume my duties anytime. Just give me the command. This new place of ours feels so exciting. So much potential.',
            );
          }
          text(' ');
          if (t.ranad === 4) {
            text(
              "Master, have you inspected the yard? It's full of old things. It'll take weeks for me to clear all that. ",
            );
          }
          text(' ');
        });
        text(' ');
        t.girlidstop = true;
        text(' ');
      }
      text(' ');
      if (t.ariano !== 1) {
        text(' ');
        if (s.girlid <= 50 || s.girlid === 205) {
          text(' You have just brought ');
          show(s.girlname, '$girlname');
          text(
            " to your household and she's currently busy exploring her new home and familiarizing herself with everything. ",
          );
        } else if (t.npc.girlid === 55) {
          text(' ');
          show(s.girlname, '$girlname');
          text(
            " has just arrived at your household following the debacle on Marston Avenue. She'll spend the day familiarizing herself with her new surroundings. ",
          );
        } else {
          text(' ');
          if (t.npc.back4 >= -1 && t.girlidstop !== true) {
            text("You've just brought ");
            show(s.girlname, '$girlname');
            text(
              " back from the slave market. She's going to be busy exploring her new home for at least a couple of hours.  ",
            );
          } else {
            if (t.girlidstop !== true) {
              text(" You've just released ");
              show(s.girlname, '$girlname');
              text(" from her captivity. She'll be busy exploring her new home for at least a couple of hours.   ");
              if (
                t.npc.aback4 === -2 &&
                t.npc.daysa <= 2 &&
                t.npc.masterlove <= 19 &&
                s.saying === undefined &&
                t.npc.traitrel !== 9
              ) {
                html('<br><br>');
                t.capran = random(1, 20);
                el('strong', {}, () => {
                  show(t.girlname, '_girlname');
                  text(':');
                });
                text(' ');
                el('em', {}, () => {
                  text(' ');
                  if (t.capran === 1) {
                    text('Soo… What are your fucking plans with me?');
                  }
                  text(' ');
                  if (t.capran === 2) {
                    text("(Glares) That wasn't a fair fight.");
                  }
                  text(' ');
                  if (t.capran === 3) {
                    text("Don't think for a second I'll become your pet. Just send me off to the mines or whatever.");
                  }
                  text(' ');
                  if (t.capran === 4) {
                    text('What the hell is this place?');
                  }
                  text(' ');
                  if (t.capran === 5) {
                    text(
                      "(Gives you an evil glare) Don't try anything, mister. I've dealt with worse-looking brutes than you.",
                    );
                  }
                  text(' ');
                  if (t.capran === 6) {
                    text("You know, for a captor, you're surprisingly boring.");
                  }
                  text(' ');
                  if (t.capran === 7) {
                    text('(Evil glare)');
                  }
                  text(' ');
                  if (t.capran === 8) {
                    text('Don’t try anything, asshole.');
                  }
                  text(' ');
                  if (t.capran === 9) {
                    text('Wanna fight me again? Come on. I can take you.');
                  }
                  text(' ');
                  if (t.capran === 10) {
                    text("I'm the wrong girl for you… You're way over your head. I will never become your slave. ");
                  }
                  text(' ');
                  if (t.capran === 11) {
                    text(
                      "So, asshole. What's your plans with me? Mines? A ranch? Talk to me. I'm climbing all over the walls here… ",
                    );
                  }
                  text(' ');
                  if (t.capran === 12) {
                    text(
                      "(Laughs and shakes her head) Why are you staring at me? I could take you, in single combat. Let's fight again, shall we?",
                    );
                  }
                  text(' ');
                  if (t.capran === 13) {
                    text('Wipe that ugly smile off your face.');
                  }
                  text(' ');
                  if (t.capran === 14) {
                    text("That fight wasn't fair at all. I know I could take you, alone, in a dark Marston alley.");
                  }
                  text(' ');
                  if (t.capran === 15) {
                    text('Well, look who we got here. My own Mr. Captor. What the hell do you want?');
                  }
                  text(' ');
                  if (t.capran === 16) {
                    text('(Ironic voice) Oh, hello, dear Sir. How can this obedient slave help you?');
                  }
                  text(' ');
                  if (t.capran === 17) {
                    text("(Ironic voice, fake smile) Oh look, it's my dear Master. How can I be of service?");
                  }
                  text(' ');
                  if (t.capran === 18) {
                    text("Hello asshole. Yeah, you might've won the first round. But I'm not done with you yet.");
                  }
                  text(' ');
                  if (t.capran === 19) {
                    text("Oh… (Laughs) I'm not fucking done with you yet. Just wait.");
                  }
                  text(' ');
                  if (t.capran === 20) {
                    text(
                      '(Is outside in your yard, casting suspicious eyes at the walls) Oh. Hello. What do you want?',
                    );
                  }
                  text(' ');
                });
                text(' ');
                s.saying = 1;
                text(' ');
              }
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.kind <= 5 && s.willpower >= 20) {
            html(
              '<br><br>' +
                " The girl's evilness seeps out from her eyes as she's taking a look around the household – this slave will most likely mean trouble if not quickly subdued. ",
            );
          }
          text(' ');
        }
        text('  ');
      }
      text(' ');
      if (s.girlid === 1) {
        html(
          '<br><br>' +
            " It's obvious right away that the girl's used to performing maidly services. She's already straightened the pillows in your ",
        );
        if (s.liveroom === 1) {
          text('dilapidated');
        }
        text(
          " living room and carried some dishes to the kitchen. You hope that she's not doing it only to impress you on her first day here. ",
        );
      }
      text(' ');
      if (s.girlid === 2) {
        html(
          '<br><br>' +
            " It's however obvious that you're going to have a hard time with this girl if you plan on molding her into a docile servant. She's acting like a spoiled and ungrateful teenager that shows no signs of taking her signed slave document seriously. Her jacket and dirty boots lie scattered in your hallway and she's already helped herself with whatever refreshments she's found in the kitchen. ",
        );
        if (s.foodstuff >= 1 && s.rebspec === true) {
          html('<br><br><strong>One ration removed from inventory!</strong>');
          s.foodstuff -= 1;
          delete s.rebspec;
          html(
            '<br><br><strong>Rebecca:</strong> <em>' +
              "What the hell is this? Too fucking dry. These canned beans must be older than I am. Guess you've spent all your cash buying innocent little girls from the slave market? Am I right? Haha.</em>" +
              "<br><br> Rebecca's <strong>Defiance (+7)</strong> has increased! ",
          );
          s.defcount += 7;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.girlid === 3) {
        html(
          '<br><br>' +
            " You notice right away that the girl's used to living under a master's mercy, even if there are certain things that could improve. ",
        );
        show(s.girlnames, '$girlnames');
        html(
          " already done some basic chores during the first hour and you understand that she's willing to offer herself sexually – if you've not completely misread the signs. <br>" +
            '<br>',
        );
        el('strong', {}, () => {
          el('em', {}, () => {
            text('In an effort to impress her new master, ');
            show(s.girlnames, '$girlnames');
            text(' much easier to persuade into having sex (+20) during her first day at your household.');
          });
        });
        text(' ');
        s.specialsex = true;
        text(' ');
      }
      text(' ');
      if (s.girlid === 6 && s.michspecial === true) {
        html(
          "<br><br> The teenager looks a bit uneasy, however, like there's something troubling her. <br><br>" +
            '<strong>Michelle:</strong> <em>' +
            "I… I have to tell you one thing, Sir. It's always been hard for me to fit in at new places. Especially if there are like a bunch of rules or other stuff I must follow. So… Just bear with me until I get the hang of it around here, okay?</em>" +
            "<br><br> Due to Michelle's social nature, all dinner, cinema and walking events will have a <strong>" +
            '-10 modification</strong> for her first three days at your household. ',
        );
        delete s.michspecial;
        text(' ');
      }
      text(' ');
      if (s.girlid === 9 && s.sofiaspecial === true) {
        html('<br><br>');
        if (s.liveroom >= 3) {
          text(
            "The proud Latina has occupied the couch in your living room, like she owns the place, and lets her eyes wander over the room's expensive decorations. ",
          );
        } else {
          text(
            "The proud Latina spends her first hours in your living room, walking around like an agent that's inspecting a hotel room for a nobleman's visit.",
          );
        }
        html('<br><br>');
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          if (s.liveroom >= 3) {
            text("I'm impressed, ");
            if (s.masterage <= 36) {
              text('muchacho ');
            } else {
              text('hombre');
            }
            text('. This place isn’t as bad as I thought it would be.');
          } else {
            text(
              "Fuck… Hombre? What is this place you've brought me to? So simple. Feels like I'm back at that stupid Kymanto hellhole again.",
            );
          }
        });
        html('<br><br>');
        show(s.girlnames, '$girlnames');
        text(' ');
        el('strong', {}, () => {
          text('Happiness ');
          if (s.liveroom >= 3) {
            text('(+2)');
            el('strong', {}, () => {
              text(' has increased!');
              s.happiness += 2;
            });
          } else {
            text('(-2)');
            el('strong', {}, () => {
              text(' has decreased!');
              s.happiness -= 2;
            });
          }
          text(' ');
          delete s.sofiaspecial;
          text(' ');
        });
      }
      text('  ');
      if (s.girlid === 16 && s.daksay1 === 1) {
        html(
          '<br><br><strong>Dakota:</strong> <em>' +
            "Okay, everything is a little new around here – for the both of us. So, I've made up some rules that I want to bring up now that we are housemates and everything. <br>" +
            '<br>' +
            " One. I don’t like being told what to do, unless it's… ehm, something I really enjoy. Don’t nag me during the days and everything will be super-cool between us. Okay? <br>" +
            '<br>' +
            ' Two, living with Aimee was as close to being a slave without signing any document thingies. I will not do stuff that reminds me of my life back there. It includes cleaning, house chores, cooking… yeah. You get the point. Leave that to real slaves. <br>' +
            '<br>' +
            " And lastly, I will help myself to any kinds of food around here. I hate eating after a fixed schedule. Don’t expect me to show up at breakfast or dinners, even if it might happen if I'm hungry. <br>" +
            '<br> That should be all. Are we good? </em>',
        );
        delete s.daksay1;
        html("<br><br> Dakota's <strong>Defiance (+8)</strong> has increased! ");
        s.defcount += 8;
        text(' ');
      }
      text(' ');
      if (s.girlid === 362 && s.helm1say === true && t.npc.daysa <= 2) {
        html('<br><br>');
        if (s.techmod >= 2) {
          text(
            "You catch Mr. Helm admiring your tremendously expensive tech module that's set up close to your office. The man is almost twitching from excitement, as if he's fighting an urge to throw himself over it like a hungry wrool cat being offered food.",
          );
        } else {
          text(
            "You catch Gregory outside on your walls where he's looking out over Ikaanos with an longing, almost depressed look on his face.",
          );
        }
        html('<br><br><strong>Gregory:</strong> ');
        el('em', {}, () => {
          if (s.techmod >= 2) {
            text(
              'A magnificent piece, Sir. Do you know how to use it? I can help you – not only with navigating The Grid but also if you need assistance out on the field. ',
            );
          } else {
            text('Oh, Sorry, ');
            show(s.callname, '$callname');
            text(
              '. (Long pause) So much has changed since I was a free man, before the Robárt household. This city is not moving in the right direction.',
            );
          }
        });
        text('  ');
        t.nospells = true;
        text(' ');
        if (s.techmod >= 2) {
          html(
            "<br><br> Gregory's <strong>Respect (+3)</strong> and <strong>Happiness (+4)</strong>" +
              ' have increased! ',
          );
          s.respect += 3;
          text(' ');
          s.happiness += 4;
          text(' ');
        }
        text(' ');
        delete s.helm1say;
        text(' ');
      }
      text(' ');
      if (s.girlid === 214 && s.helm2say === true && t.npc.daysa <= 2) {
        html(
          '<br><br>' +
            " Valeria is currently planning her family's future place of residence. She's gathering blankets, old decorations and other stuff that might be useful. <br>" +
            "<br> Right now, she's studying an old resin-cast vase that ",
        );
        if (s.broway >= 30) {
          text('your brother used as a "draconian" butt plug for disobedient slaves.');
        } else {
          text(
            'is a pre-Severance family heirloom, forged by the DXC printers in Jacksonville, Florida back in the 2100s.',
          );
        }
        html(
          '<br><br><strong>Valeria:</strong> <em>' +
            "This one's beautiful. Mind if I borrow it? Oh, and that room… You had one ready for us?</em>  ",
        );
        t.nospells = true;
        text(' ');
        delete s.helm2say;
        text(' ');
      }
      text(' ');
      if (s.girlid === 42 && s.torisay === undefined && s.npc.av1.state >= 1 && t.npc.daysa <= 4) {
        html('<br><br>');
        t.nospells = true;
        if (s.npc.av1.bondage >= 1 && s.npc.av1.bondage <= 9) {
          text(" Tori seems awfully concerned about her sister's predicament");
          if (s.npc.av1.likesadist >= 65) {
            text(' down in the basement, even if Lovisa is obviously enjoying it.');
          } else {
            text(' down in the basement and moves around restlessly in her newly assigned room.');
          }
          html('<br><br><strong>Tori:</strong> ');
          el('em', {}, () => {
            text("What's the deal around here, Mr. ");
            show(s.pcLastName, '$pcLastName');
            text('? What are you doing to my sister?!');
          });
          html("<br><br> Tori's <strong>Affection (-4)</strong> and <strong>Anger (+2)</strong> have been modified! ");
          s.masterlove -= 4;
          text(' ');
          s.scarefactor += 2;
          text(' ');
        } else if (s.npc.av1.bondage >= 10) {
          html(
            ' Tori is not happy about her sister being imprisoned in one of your jail cells, however. <br><br>' +
              "<strong>Tori:</strong> <em>My sister's a kind person. Why is she locked up?</em><br><br>" +
              " Tori's <strong>Affection (-4)</strong> and <strong>Anger (+2)</strong> have been modified! ",
          );
          s.masterlove -= 4;
          text(' ');
          s.scarefactor += 2;
          text(' ');
        } else if (s.npc.av1.happiness >= 15) {
          text(" Tori is currently hanging out with her sister, Lovisa, who's ");
          if (s.npc.av1.dayblock >= 1 && s.npc.av1.dayblock !== 999) {
            text('taking a couple of hours off from her normal duties to show Tori around.');
          } else {
            text('giving Tori a tour around your big house.');
          }
          html('<br><br><strong>Lovisa:</strong> ');
          el('em', {}, () => {
            text(' ');
            if (s.npc.av1.likesadist >= 65) {
              text(
                "Here's the office… And that's the door to the kitchen. Over there's the stairs to the cellar. (Whisper) Master takes me down there sometimes and… Well, it's wonderful. He has this rack that I… well, I can't get enough of it (smiles). I hope he shows you the ropes one day.",
              );
            } else {
              text(
                "There's the office and that's the stairs up to our private chambers. I love the attic. I'll show it to you later. ",
              );
              if (s.npc.av1.masterlove <= 14) {
                text(
                  "(Whisper) Never let him take you to the basement, however. It's awful. He does… horrible things down there.",
                );
              }
            }
            text(' ');
          });
          html('<br><br><strong>Tori:</strong> ');
          el('em', {}, () => {
            text(' ');
            if (s.npc.av1.likesadist >= 65) {
              text("Ehm… Okay. Well, I don't think I'm interested in that. ");
              t.strange = true;
            } else {
              if (s.npc.av1.masterlove <= 14) {
                text(
                  "(Whisper) I'll make everything better. I promise. We'll get out of this place soon. You have my word, Lovisa. ",
                );
                t.bad = true;
              } else {
                text(
                  "This place actually looks pretty cool! Too bad it's in the city. Imagine this house in a deep, peaceful forest somewhere (dreamy smile). ",
                );
              }
            }
            text(' ');
          });
          text(' ');
          if (t.strange === true) {
            html(
              '<br><br>' +
                ' Tori looks at Lovisa with a worried gaze. Her sister has obviously changed a lot since they lived together at Mr. Roberts. ',
            );
          }
          text(' ');
          if (t.bad === true) {
            html(
              "<br><br> Tori's <strong>Affection (-4)</strong> and <strong>Anger (+2)</strong> have been modified! ",
            );
            s.masterlove -= 4;
            text(' ');
            s.scarefactor += 2;
            text(' ');
          }
          text(' ');
        } else {
          html(
            "  Tori is awfully concerned about her sister's obvious state of distress, however. The two girls are currently occupying a private room, where Tori's trying to comfort Lovisa.  <br>" +
              "<br><strong>Tori:</strong> <em>I'll make everything better. I promise. I'm here now. Okay?</em><br>" +
              "<br> Tori's <strong>Stress (+10)</strong> and <strong>Happiness (-2)</strong> has been modified! ",
          );
          s.stress += 10;
          s.happiness -= 2;
          text(' ');
        }
        text(' ');
        s.torisay = 1;
        text(' ');
      }
      text(' ');
    } else {
      text(' ');
      if (s.girlid === 35) {
        text(' ');
        show(s.girlname, '$girlname');
        text(
          " is obviously upset about having to act as a Master's fuck-toy and servant. She's currently moving around restlessly, her eyes and mind searching for a way out of this nightmare. ",
        );
      }
      text(' ');
      if (s.girlid !== 35) {
        text(' ');
        show(s.girlname, '$girlname');
        text(
          " is obviously upset about her situation. She's taken refuge in the guestroom and sits motionless on one of the beds, waiting for this nightmare to end. ",
        );
      }
      text(' ');
    }
    text(' ');
    s.sleeps = false;
    text(' ');
    s.sedpos = 0;
    text(' ');
  }
  text(' ');
  if (s.dayblock === 12 && s.girldo !== 99) {
    text(' ');
    t.garden = true;
    text(' ');
    if (s.happiness >= 10) {
      text(' ');
      if (s.girlphase <= 2) {
        text(' ');
        if (s.girldo <= 0) {
          show(s.girlname, '$girlname');
          text(
            " is currently walking restlessly between two strawberry beds, looking more lost than the gardener you've assigned her as.",
          );
        }
        text(' ');
        if (s.girldo === 1) {
          show(s.girlname, '$girlname');
          text(
            ' has placed herself next to a potato patch, trying to remove some weed using a primitive stick. Her efficiency is severely lacking.',
          );
        }
        text(' ');
        if (s.girldo === 2) {
          show(s.girlname, '$girlname');
          text(
            ' is currently washing some QuickPo in a water basin – a genetically modified Potato that can grow its first edible batch in less than a week after getting planted.',
          );
        }
        text(' ');
        if (s.girldo === 3) {
          show(s.girlname, '$girlname');
          text(
            " moves satisfyingly efficient between your growing beds, trying to catch any weeds she might've missed, while chasing away roaches, Dunga flies and other Raanic pests.",
          );
        }
        text(' ');
        if (s.girldo >= 4) {
          show(s.girlname, '$girlname');
          text(
            ' is working efficiently all over your garden, replanting QuickPo, clearing weed and giving your beds a finishing touch that not only increases their yield, but also makes your yard look beautiful and serene. ',
          );
          if (t.npc.wear === 'naked') {
            html("<br><br> She's currently doing her garden duties completely naked");
            if (s.weatherroll === 8) {
              text(' - unprotected from the excruciating sun.');
            } else if (s.weatherroll <= 3) {
              text(
                ". You notice how she's shivering from the cold rain that has covered her body in a hue of wetness.",
              );
            } else {
              text(". The current weather doesn't affect her unclothed state, however.");
            }
            text(' ');
          }
          text(' ');
          if (s.saying === undefined && t.npc.sex === 0 && t.blocksex !== true && t.mychild === undefined) {
            t.ran = random(1, 7);
            html('<br><br>');
            el('strong', {}, () => {
              show(t.girlname, '_girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text(' ');
              if (t.npc.willpower <= 4) {
                text(' ');
                if (t.ran === 1) {
                  text('Ah, greetings, ');
                  show(s.callname, '$callname');
                  text('. How can I serve you?');
                }
                text(' ');
                if (t.ran === 2) {
                  text('Good day to you, ');
                  show(s.callname, '$callname');
                  text('. ');
                  if (t.npc.masterlove <= 19) {
                    text('(Shivering voice) ');
                  }
                  text('You want me, or my body, for something?');
                }
                text(' ');
                if (t.ran === 3) {
                  text('Oh. Hello. How can I be of service?');
                }
                text(' ');
                if (t.ran === 4) {
                  text('Greetings, ');
                  show(s.callname, '$callname');
                  text('. You want me for something?');
                }
                text(' ');
                if (t.ran === 5) {
                  text('(Bows her head) Salutations, ');
                  show(s.callname, '$callname');
                  text('.');
                }
                text(' ');
                if (t.ran === 6) {
                  text('Greetings.');
                  if (t.npc.masterlove <= 19) {
                    text(' (Trembling voice)');
                  }
                  text(' You want me to service you orally, ');
                  show(s.callname, '$callname');
                  text('?');
                }
                text(' ');
                if (t.ran === 7) {
                  text('Hello, most venerable Lord. How can I be of service?');
                }
                text(' ');
              } else {
                text(' ');
                if (t.ran === 1) {
                  text('(Mumbling) Damn… All this dungah…');
                }
                text(' ');
                if (t.ran === 2) {
                  text('(Mumbling) Oh. More weed. A never-ending battle.');
                }
                text(' ');
                if (t.ran === 3) {
                  text('Oh. Hello. How… are you?');
                }
                text(' ');
                if (t.ran === 4) {
                  text('Hello. You want me for something?');
                }
                text(' ');
                if (t.ran === 5) {
                  text('(Chases a rat away) Be gone!');
                }
                text(' ');
                if (t.ran === 6) {
                  text("That's another cartwheel of dungah cleared today.");
                }
                text(' ');
                if (t.ran === 7) {
                  text('(Mumbles to herself) Damn. I need better tools. Ah, hello.');
                }
                text(' ');
              }
              text(' ');
            });
            text(' ');
            s.saying = true;
            text(' ');
          }
          text('  ');
        }
        text(' ');
      } else {
        text(" It's getting late and ");
        show(s.girlname, '$girlname');
        text(" has just finished preparing your garden for tomorrow's usual tasks.  ");
        if (s.saying === undefined) {
          t.ran = random(1, 7);
          html('<br><br>');
          el('strong', {}, () => {
            show(t.girlname, '_girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (t.ran === 1) {
              text('QuickPo growing. Fertilizers applied…');
            }
            text(' ');
            if (t.ran === 2) {
              text('(Mumbling) Good Moons… Finally some rest.');
            }
            text(' ');
            if (t.ran === 3) {
              text('Oh. Hello.');
            }
            text(' ');
            if (t.ran === 4) {
              if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) >= 90) {
                text('(Stares hungrily on a well-shaped zucchini). Oh, hello, Master.');
              } else {
                text('Hello, Sir.');
              }
            }
            text(' ');
            if (t.ran === 5) {
              text('Hey. I was just about to wrap things up here.');
            }
            text(' ');
            if (t.ran === 6) {
              text("I'll take care of the rest tomorrow.");
            }
            text(' ');
            if (t.ran === 7) {
              text('We probably need a new shovel, Sir.');
            }
            text(' ');
          });
          text(' ');
          s.saying = true;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      s.sedpos = 42;
      text(' ');
    } else {
      text(' ');
      show(s.girlname, '$girlname');
      text(
        " is currently out in your yard, trying to perform her garden duty. The girl's depression severely impedes her work, however, and you find her slumped down on a chair next to the strawberry bed. ",
      );
      s.sedpos = 41;
      text(' ');
    }
    text(' ');
    if (s.weatherroll <= 4) {
      html("<br><br> The bad weather doesn't help your ");
      show(t.callit, '_callit');
      text(' with ');
      if (t.sex === 0) {
        text('her');
      } else {
        text('his');
      }
      text(" chores. They'll be somewhat inhibited until the clouds pass. ");
    }
    text(' ');
  } else {
    text(' ');
    if (s.girlphase === 1 && s.daycount >= 66 && s.girldo !== -99 && t.nono !== true && t.stopall !== true) {
      text(' ');
      s.sleeps = false;
      text(' ');
      if (s.girlid === 13 && s.quest_cat === 4 && s.avatarunc !== true) {
        text(' ');
        s.girldo = 0;
        text(' ');
        t.special = true;
        text(' ');
        s.quest_cat = 5;
        html(
          ' <em>“Good morning, Master!” <br><br>' +
            ' “I’ll need to analyze the samples we brought back from the jungle before I can develop a candidate treatment for Fetid Blindness. We don’t have what I need here in the household, but likely the Kymanto Syndicate would have everything I need in their laboratories – and I know you have some pull with them. <br>' +
            '<br>' +
            ' If you can arrange access for me, Master, I should be able to complete the analysis in a day or two. Please let me know when that will be possible. I’ll be most grateful.“ </em>' +
            '<br><br>' +
            ' Caitlin respectfully turns to leave you to your work, but not before favoring you with a flirty expression, her mouth hanging slightly open, her eyes hungry. Then, she wiggles her shapely hips as she leaves the room. You feel a stirring inside your pants. <br>' +
            '<br><br>',
        );
        include('Journal');
        text(' ');
      }
      text(' ');
      if (s.girldo <= 0 && t.special !== true && t.nono === undefined) {
        text(' ');
        if (s.happiness >= 10) {
          text(' ');
          s.sedpos = 1;
          text(' ');
          show(s.girlname, '$girlname');
          text(' is relaxing in the couch in the living room, where she’s ');
          if (s.girlroll <= 1) {
            text('currently reading a book about unimportant subjects.');
          }
          text(' ');
          if (s.girlroll === 2) {
            text('currently reading about clothes and customs in an old magazine.');
          }
          text(' ');
          if (s.girlroll === 3) {
            if (s.masterlove >= 75) {
              text('painting a picture that’s supposedly a gift to you.');
            } else {
              text('procrastinating all her morning chores to the next day.');
            }
          }
          text(' ');
          if (s.girlroll === 4) {
            text('eating some nuts that she found lying around in the kitchen.');
          }
          text(' ');
          if (s.girlroll >= 5) {
            text('building miniature forts using decommissioned weapon parts.');
          }
          text(' ');
          if (
            s.masterlove <= 54 &&
            s.willpower >= 40 &&
            s.traitfem >= 40 &&
            s.defevent === undefined &&
            s.afraid <= 2
          ) {
            t.def = true;
            s.defevent = 1;
            t.ran = random(1, 5);
            html('<br><br> The girl looks up at you and speaks out in an irritated voice: <br><br>');
            el('em', {}, () => {
              text(' ');
              if (t.ran === 1) {
                text("What the fuck do you want? I'm busy.");
              }
              text(' ');
              if (t.ran === 2) {
                text("Stop disturbing me. I'm concentrating. ");
              }
              text(' ');
              if (t.ran === 3) {
                text("It's not okay to walk in on someone else like that. Learn some manners.");
              }
              text(' ');
              if (t.ran === 4) {
                text(' ');
                if (s.girlid === 11) {
                  text(
                    "What the hell? I need some privacy, okay? I've been fucking harassed by space marines for almost a year. I don’t have the energy to deal with you sneaking around like this. I'm resting.",
                  );
                } else {
                  text("Hey, this is my private space, okay? What the hell do you want? I'm resting.");
                }
                text(' ');
              }
              text(' ');
              if (t.ran === 5) {
                if (s.girlid === 11) {
                  text(
                    "Hey, I was concentrating. What do you want? Just checking in on your expensive slave? I'm busy.",
                  );
                } else {
                  text('Fuck. You startled me. Don’t do that again. So, get it out. What do you want?');
                }
                text(' ');
              }
              text(' ');
            });
            text(' ');
          }
          text(' ');
          if (
            s.masterlove <= 54 &&
            s.willpower >= 40 &&
            s.traitfem <= 39 &&
            s.defevent === undefined &&
            s.afraid <= 2 &&
            t.npc.traitpure <= 24 &&
            s.girlid !== 13
          ) {
            t.def = true;
            s.defevent = 1;
            t.ran = random(1, 5);
            html('<br><br> The girl looks up at you and speaks out in a creepy tone: <br><br>');
            el('em', {}, () => {
              text(' ');
              if (t.ran === 1) {
                text("WHAT? Can't you see I'm busy?");
              }
              text(' ');
              if (t.ran === 2) {
                text("Seriously? I'm trying to concentrate. Please, leave me alone.");
              }
              text(' ');
              if (t.ran === 3) {
                text('Hey, keep yourself to your own quarters. Okay? I need some time alone.');
              }
              text(' ');
              if (t.ran === 4) {
                text("I've claimed this room now. Go find pleasure somewhere else. I need to be alone.");
              }
              text(' ');
              if (t.ran === 5) {
                text(
                  'This is my meditation time. My mind is reaching into the depths of Raana right now. Leave. Me. Alone.',
                );
              }
              text(' ');
            });
            text(' ');
          }
          text(' ');
          if (
            s.masterlove <= 54 &&
            s.willpower >= 20 &&
            s.willpower <= 45 &&
            s.girlid === 1 &&
            s.scarefactor <= 1 &&
            s.afraid <= 2 &&
            s.defevent === undefined
          ) {
            s.defevent = 1;
            t.ran = random(1, 5);
            t.ran2 = random(1, 5);
            html('<br><br> The young girl looks up at you and says: <br><br>');
            el('em', {}, () => {
              text(' ');
              if (t.ran === 1) {
                text('Sorry, I was just about to get to it all… I had to… rest my legs a bit.');
              }
              text(' ');
              if (t.ran === 2) {
                text("Hello. I'm having a day off right now. ");
                if (s.daysa <= 3) {
                  text("I know I'm new here and all but ");
                }
                text(
                  'Master Robert always sanctioned those days when we girls felt like taking one, and I intend to keep that tradition going. ',
                );
                t.def = true;
              }
              text(' ');
              if (t.ran === 3) {
                text('Hello! I was just… studying the sofa here. It has a difficult spot.');
              }
              text(' ');
              if (t.ran === 4) {
                text('Oh, hello. (Nervous smile) I was just admiring the wooden beams in the ceiling. ');
                if (s.daysa <= 4) {
                  text(
                    "This looks like a pre-severance house you know. Correct me if I'm wrong, I haven’t had the time to explore this house properly yet. But it's fascinating.",
                  );
                } else {
                  text(
                    "I feel so good living in a pre-severance house. I've dated it to around 2245. That means it's over 250 years old! So cool.",
                  );
                }
              }
              text(' ');
              if (t.ran === 5) {
                if (t.ran2 === 1) {
                  text('Hej, hur känner du dig idag?');
                }
                if (t.ran2 === 2) {
                  text('Hej, vän och ägare av detta hushåll.');
                }
                if (t.ran2 === 3) {
                  text('Med svärd och sköld skall jag segra över våra fiender!');
                }
                if (t.ran2 >= 4) {
                  text('Jag gillar åldern på dig. Och på ditt hushåll.');
                }
                text(
                  " Sorry, just practicing my Scandie tongue. I feel I need to connect better with my roots. That's why… I'm sitting here… ",
                );
              }
              text(' ');
            });
            text(' ');
          }
          text('  ');
          if (s.masterlove >= 55 && s.phase1spec1 === false) {
            text(' ');
            s.phase1spec1 = true;
            text(' ');
            if (s.willpower >= 3) {
              html('<br><br>');
              show(s.girlname, '$girlname');
              html(' looks up at you with a smile on her face as you enter the room. <br><br>');
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              text(' ');
              el('em', {}, () => {
                text(' ');
                if (s.descroll === 1) {
                  text('What’s happening today? Got anything planned for us?');
                }
                text(' ');
                if (s.descroll === 2) {
                  text('I’d really like go out today. It’s so boring in here.');
                }
                text(' ');
                if (s.descroll === 3) {
                  text('(Yawn) It feels like I’ve overslept. I’m so tired. So, you got any plans for us today?');
                }
                text(' ');
              });
              text(' ');
            }
            text(' ');
            if (s.willpower <= 2) {
              html('<br><br> As you enter the room, ');
              show(s.girlname, '$girlname');
              html(' looks up at you with an obsequious smile. <br><br>');
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              text(' ');
              el('em', {}, () => {
                text(' ');
                if (s.descroll === 1) {
                  text('What’s your plans for me today, ');
                  show(s.callname, '$callname');
                  text('?');
                }
                text(' ');
                if (s.descroll === 2) {
                  text('How can I serve you, dear master?');
                }
                text(' ');
                if (s.descroll === 3) {
                  text('Can I do something for you? ');
                  if (s.naked === false) {
                    text('You want me to get naked?');
                  }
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
        if (s.happiness <= 9 && t.special !== true) {
          text(' ');
          s.sedpos = 2;
          text(' You find ');
          show(s.girlname, '$girlname');
          text(
            ' lying in the couch in your living room, crawled into a fetal position. She’s severely depressed and stares blankly into space. Someone needs to cheer her up! ',
          );
        }
        text(' ');
      }
      text(' ');
      if (s.girldo === 1 && t.ariano === undefined && t.nono === undefined) {
        text(' ');
        if (s.happiness >= 10) {
          text(' ');
          s.sedpos = 3;
          text(' ');
          show(s.girlnames, '$girlnames');
          html(' spending the early day doing some cleaning chores in your living room. <br><br>');
          if (s.girlroll <= 1) {
            text(
              'She has however temporarily abandoned the water bucket and delved into some old books that she found in one of the cupboards. ',
            );
            s.sedpos = 4;
          }
          text(' ');
          if (s.girlroll === 2) {
            text(
              "The girl has left her duties half-done, however. You notice several sloppy mistakes: like how she's managed to smear some dirt over a larger area rather than removing it, and forgotten to wipe the floors underneath the furniture.",
            );
          }
          text(' ');
          if (s.girlroll === 3) {
            text(
              'The girl’s understanding of what duty means seems a bit lackluster, however, as you catch her either staring out the window, going through some magazines, or resting in one of your armchairs.',
            );
          }
          text(' ');
          if (s.girlroll === 4) {
            text(
              'You’ve noticed how she’s made several runs to the restroom during the past hours, however, where she spends long moments that cannot be justified by something natural. You suspect she’s procrastinating her tasks by just sitting in there and passing time. ',
            );
            if (s.defevent === undefined) {
              t.def = true;
              t.defscore = 1;
              s.defevent = 1;
            }
            text(' ');
          }
          text(' ');
          if (s.girlroll >= 5) {
            text(
              'The girl performs a decent job, but has no intention to create that extra "touch" a servant should strive for in her master’s most important chamber. She hasn’t put in any newly picked flowers, straightened the cushions, or polished your table, making the area look more like a cheap hotel room instead of the opulent sanctuary she should strive for it to be. ',
            );
          }
          text(' ');
          if (
            s.scarefactor <= 1 &&
            s.willpower >= 70 &&
            s.defevent === undefined &&
            s.afraid <= 2 &&
            s.masterlove <= 59 &&
            s.girlid !== 2 &&
            s.girlid !== 9 &&
            s.girlid !== 10
          ) {
            s.defevent = 1;
            t.ran = random(1, 5);
            html('<br><br> The girl looks up at you and speaks out in a tired voice: <br><br>');
            el('em', {}, () => {
              text(' ');
              if (s.girlid !== 13) {
                text(' ');
                t.def = true;
                text(' ');
                if (t.ran === 1) {
                  text(
                    "Fuck, I feel so wasted right now. I've overdone myself completely. I'll have to take the day off tomorrow. Haha… I guess Master just has to accept that (smile).",
                  );
                }
                text(' ');
                if (t.ran === 2) {
                  text(
                    "Hey, this old house of yours. It's rotten. Mildew everywhere. Can't get it clean no matter how much I try. ",
                  );
                  if (s.girlid !== 14) {
                    text('I think that lost brother of yours has crawled up and died somewhere in here. Haha!');
                  }
                }
                text(' ');
                if (t.ran === 3) {
                  text(
                    "This fucking house. It drives me crazy. It smells like… old man everywhere. And I think it's coming from the bedroom.",
                  );
                }
                text(' ');
                if (t.ran >= 4) {
                  text(
                    'You have to scale down my chores a bit. This big house. Yikes… It drives me crazy. Way too much to do for one girl alone.',
                  );
                }
                text(' ');
              } else {
                text(' ');
                if (t.ran <= 2) {
                  text(
                    "Hey, I know it's my duty and all, I'm a purchased slave, but I just need to take some time off. I'm not feeling very well right now. And you'll honestly just have to deal with that fact.",
                  );
                }
                text(' ');
                if (t.ran === 3) {
                  text(
                    "I don’t know what I've signed up for but this house… It's… too difficult to handle for just one girl. Please, take my words seriously.",
                  );
                }
                text(' ');
                if (t.ran >= 4) {
                  text(
                    "Honestly, I think this house is sick. I've smelled it before, in the marshes. It's something rotten in here that you need to deal with. Because I'm not going to. I refuse. ",
                  );
                }
                text(' ');
              }
              text(' ');
            });
            text(' ');
          }
          text(' ');
          if (
            s.masterlove <= 65 &&
            s.willpower >= 40 &&
            s.defevent === undefined &&
            s.afraid <= 2 &&
            s.girlid === 2 &&
            s.daysa >= 6 &&
            s.girlid !== 13
          ) {
            t.def = true;
            s.defevent = 1;
            t.ran = random(1, 5);
            html('<br><br> The girl looks up at you and speaks out in a cocky voice: <br><br>');
            el('em', {}, () => {
              text(' ');
              if (t.ran === 1) {
                text(
                  "Fuck… This really isn’t me. I'm used to taking a dump in the forest and… just throwing my mess around. Nah. Need a long fucking break.",
                );
              }
              text(' ');
              if (t.ran === 2) {
                text("Hey, I'm taking the day off after this. Moons almighty this really is too much for me.");
              }
              text(' ');
              if (t.ran === 3) {
                text(' ');
                if (s.girlroll === 5) {
                  text(
                    "Look! Spotless. I'm the fucking best maid ever. I also burned some old garbage from your brother outside in the yard. A big bunch of stupid photos of a dirty kid and some old folks. Don't collect so much shit. Gotta travel light. Like raiders do!",
                  );
                  t.noo = true;
                } else {
                  text(
                    "Shit. I'm so tired right now. I've exhausted myself. Oh, and I broke an old vase in the kitchen earlier. Good riddance. It was so ugly.",
                  );
                }
                text(' ');
              }
              text(' ');
              if (t.ran === 4) {
                if (s.girlroll === 5) {
                  text(
                    "Look! Impressed? You should be. I've spent several hours in this fucking room. It was a real mess. You throw your stuff around like some punk kid! Haha…",
                  );
                } else {
                  text(
                    "This house is so fucking hard to clean. Your brother must've been a real crack head. Man, it's something… ingrained everywhere that I just can't get rid off.",
                  );
                }
                text(' ');
              }
              text(' ');
              if (t.ran === 5) {
                text(
                  "Hey, all done for today. And yeah, I broke one of the lamps in the kitchen. You have to replace that. And don't get that cheap stuff again. Just stupid… Breaks all the time. ",
                );
                t.noo2 = true;
              }
              text(' ');
            });
            text(' ');
            if (t.noo === true) {
              html('<br><br>');
              show(s.girlname, '$girlname');
              html(' has destroyed a priceless family artifact! Your <strong>WILLPOWER (-1)</strong> has decreased! ');
              s.masterwill -= 1;
              text(' ');
              t.defscore = 3;
              text(' ');
            }
            text(' ');
            if (t.noo2 === true) {
              html('<br><br>');
              el('strong', {}, () => {
                text('12 dollars removed from your Inventory! ');
                s.cash -= 12;
                text(' ');
                t.defscore = 2;
                text(' ');
              });
            }
            text(' ');
          }
          text(' ');
          if (
            s.masterlove <= 54 &&
            s.willpower >= 40 &&
            s.traitfem <= 39 &&
            s.defevent === undefined &&
            s.afraid <= 2 &&
            s.girlid === 9
          ) {
            t.def = true;
            s.defevent = 1;
            t.ran = random(1, 5);
            html('<br><br> The hotheaded Latina looks up at you and says: <br><br>');
            el('em', {}, () => {
              text(' ');
              if (t.ran === 1) {
                text(' ');
                if (s.girlroll === 1) {
                  text(
                    "Hey, hombre! This fucker in this book looks like you. It's about a Fetid Blindness victim. Haha… Stupid.",
                  );
                } else {
                  text(
                    "Fuck, this girl is so wasted. Hey, why don't you bring your Señorita a glass of coke? Hurry up!",
                  );
                }
                text(' ');
              }
              text(' ');
              if (t.ran === 2) {
                if (s.girlroll === 1) {
                  text('Haha, so stupid. Look. This book is written by Joseph ');
                  show(s.pcLastName, '$pcLastName');
                  text(
                    '. That\'s your brother, right? Haha… "My Valley above". What a stupid name. And so poorly written. Not that I am an educated Señorita, but still!',
                  );
                } else {
                  text(
                    "Hombre, hombre… This is the last time I'm doing this. I am so fucking wasted. Not my kind of life acting as a maid. Okay. I'll go grab a soda in the kitchen. ",
                  );
                  s.girldo = 0;
                }
                text(' ');
              }
              text(' ');
              if (t.ran === 3) {
                if (s.girlroll === 2) {
                  text(
                    "Hey, hombre. Look at this. Your window is fucking… weak or something. I cracked it. It happened again! I just break stuff all the time. Haha… That's the way I am and I cannot help it (cocky smile). ",
                  );
                  t.nno = true;
                } else {
                  text('Yo, ');
                  if (s.masterage >= 40) {
                    text('old man');
                  } else {
                    text('hombre');
                  }
                  text(
                    ', I kinda broke your coffee pot earlier today. I just passed by it in the kitchen and it fell to the floor. ',
                  );
                  if (s.avatars >= 2) {
                    text('It must be that stupid ass ');
                    show(s.avIn_girlname, '$avIn_girlname');
                    text(' who placed it there. Fuck…');
                  } else {
                    text('Watch where you place your fucking stuff in the future, okay?');
                  }
                  text(" I could've hurt myself.");
                  t.noo3 = true;
                }
              }
              text(' ');
              if (t.ran === 4) {
                text(
                  "Jesus Christ, my savior… This place really needs an extra maid, okay? I ain't doing more shit like this, okay. Understood? You better get some other girl in here to clear out all this mess, okay hombre?",
                );
              }
              text(' ');
              if (t.ran === 5) {
                text(
                  "Hey, hombre, what's that look? I'm praying, okay? Gotta take it easy when I do. Don't have time to do my Hail Mary when you force me to run around your ",
                );
                if (s.liveroom <= 2) {
                  text('filthy old');
                } else {
                  text('fucking big');
                }
                text(' house all day.');
              }
              text(' ');
            });
            text(' ');
            if (t.noo === true) {
              html('<br><br>');
              el('strong', {}, () => {
                text('125 dollars removed from your Inventory! ');
                s.cash -= 125;
                text(' ');
                t.defscore = 3;
                text(' ');
              });
            }
            text(' ');
            if (t.noo3 === true) {
              html('<br><br>');
              el('strong', {}, () => {
                text('40 dollars removed from your Inventory! ');
                s.cash -= 40;
                text(' ');
                t.defscore = 2;
                text(' ');
              });
            }
            text(' ');
          }
          text(' ');
          if (s.masterlove <= 54 && s.willpower >= 40 && s.defevent === undefined && s.afraid <= 2 && s.girlid === 10) {
            t.def = true;
            s.defevent = 1;
            t.ran = random(1, 5);
            html('<br><br> The troubled ');
            if (s.age <= 20) {
              text('youth');
            } else {
              text('woman');
            }
            html(' looks up at you and says: <br><br>');
            el('em', {}, () => {
              text(' ');
              if (t.ran === 1) {
                text(' ');
                if (s.girlroll === 1) {
                  text(
                    "This book here… I think I'll have to read it through. It has completely obsessed me. Sorry, Sir, but that's it for today. But I think I've done good, right? ",
                  );
                  s.girldo = 0;
                } else {
                  text(
                    "There. Great. That's it for today. I know there's the laundry and everything but I've done enough chores for today. ",
                  );
                  s.girldo = 0;
                }
                text(' ');
              }
              text(' ');
              if (t.ran === 2) {
                if (s.girlroll === 1 && s.broway !== undefined) {
                  text(
                    "Hey, I hope you don't mind, but this is your brother's old diary. Most interesting stuff I've read here so far. ",
                  );
                  t.ran2 = random(1, 2);
                  text(' ');
                  if (s.broway <= 19) {
                    text(' ');
                    if (t.ran2 === 1) {
                      text(
                        "He was a really kind Master, obviously. Keeping track of all his slave's birthdays, spending huge amounts of cash on them… Yikes… This Sara character that keeps reappearing. She must've been his queen or something. Oh, what a girl… She lived a fancy life in here while I was out there getting my ass fucked in a sweaty prison camp room. ",
                      );
                    }
                    text(' ');
                    if (t.ran2 === 2) {
                      text(
                        'Did you know he tried to build a "sun catcher" out in his yard? He cleared everything and buried a bunch of… copper pipes? So odd… He even talks about installing a XVG catch-switcher somewhere. Now that\'s a very expensive device. Hmm… And no obvious trace anywhere here it seems.',
                      );
                    }
                    text(' ');
                  }
                  text(' ');
                  if (s.broway >= 20 && s.broway <= 29) {
                    text(' ');
                    if (t.ran2 === 1) {
                      text(
                        "Did you know that your brother had five slaves here at one occasion? Back in… Hmm… Let's see… Ah, it was over ten years ago. Must've been expensive for him. It kinda looks he was lousy at doing the administrative work required for a big stable.",
                      );
                    }
                    text(' ');
                    if (t.ran2 === 2) {
                      text(
                        "Hmm… Look at this. Your brother sold one of his slaves, Franny Holmes, to Furry's tavern. Eight years ago. To make room for a 14-year-old orphan. He says here that he regrets selling her. He goes on and on about how good-a-slave she was but that he couldn't afford to keep her when taking in his new servant.",
                      );
                    }
                    text(' ');
                  }
                  text(' ');
                  if (s.broway >= 30) {
                    text(' ');
                    if (t.ran2 === 1) {
                      text(
                        "It's very grueling, however. I mean, here are five pages describing a four-day long bondage session with one of his slaves. Sara something… I don’t want to get into all the details but my time at the prison camp is a vacation compared to this.",
                      );
                    }
                    text(' ');
                    if (t.ran2 === 2) {
                      text(
                        "Haha, did you know that your brother was into tickling? He loved tying up his slaves and tickle their feet with a hard brush. For hours. And alternating between licking their pussies and then continue with their feet. He was a real oddball. There's lots more in here… Haha!",
                      );
                    }
                    text(' ');
                  }
                  text(" Wow… What a read. I'm gonna be busy for the rest of today. Cheers! ");
                } else {
                  text(
                    "Damn. I've stretched my leg. I'll take it easy for the rest of today. Okay. Ehm… Maybe I could… have some privacy, if it's okay? (insolent stare)",
                  );
                }
                text(' ');
              }
              text(' ');
              if (t.ran === 3) {
                text(
                  "Oh.. Hello. Sorry, I'm having one of those awful days when I just want to be left alone, okay. Ehm, is it too much to ask you to… leave the house for six or seven hours? ",
                );
                s.arousal -= 2;
                s.happiness -= 2;
              }
              text(' ');
              if (t.ran === 4) {
                text(
                  "Fuck! Don't walk in on me like that. Remember I'm an ex-con. Or… Ex-prisoner. Not that I did anything wrong. Anyway, I need better heads up, okay? Understood?",
                );
              }
              text(' ');
              if (t.ran === 5) {
                text(
                  'God almighty, you scared me. What is it? I kinda felt this room was my personal space right now. Anything you want?',
                );
              }
              text(' ');
            });
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.happiness <= 9) {
          text(' ');
          s.sedpos = 5;
          text(' ');
          show(s.girlname, '$girlname');
          text(
            ' has crawled up in one of your armchairs in the living room, where she’s sitting motionless and silent. The girl is seriously depressed and seems lost in her own thoughts. ',
          );
        }
        text(' ');
      }
      text(' ');
      if (s.girldo === 2) {
        text(' ');
        if (s.happiness >= 10) {
          text(' ');
          show(s.girlnames, '$girlnames');
          html(
            ' strolling around inside the house, doing some small chores here and there but focuses mostly on killing time and relaxing herself. <br>' +
              '<br>',
          );
          if (s.girlroll === 1) {
            text('Right now, she’s straightening some cushions in your ');
            if (s.liveroom <= 1) {
              text('crumbling');
            }
            text(' living room. ');
            s.sedpos = 3;
            text('  ');
          }
          text(' ');
          if (s.girlroll === 2) {
            text('Right now, she’s tending to last evening’s dishes inside your kitchen.  ');
            s.sedpos = 8;
            text(' ');
            if (s.mch.kitchen.level <= 0) {
              text(' ');
              if (s.descroll === 1) {
                text(
                  'The squalor is a real turnoff for the girl, who’s frowning at the unremovable grime and smelly plumbing that should have been renovated before she was even born.',
                );
              }
              text(' ');
              if (s.descroll === 2) {
                text(
                  "But the room’s squalor is a big turnoff, and you notice how the girl frowns and moans from disgust when she's exposed to the decrepitude that’s festered in every corner.",
                );
              }
              text(' ');
              if (s.descroll === 3) {
                text(
                  'The girl seems to be in a hurry, probably not wanting to stay in this dilapidated room any longer than what is absolutely necessary.',
                );
              }
              html('<br><br> The room’s Aura negatively affects ');
              show(s.girlnames, '$girlnames');
              html(' <b>Arousal</b>! ');
              if (s.arousal >= 0) {
                s.arousal -= 1;
              }
              text(' ');
              s.masterlove -= 1;
              text(' ');
            }
            text(' ');
            if (s.mch.kitchen.level2 >= 2) {
              text(' ');
              if (s.descroll === 1) {
                text(
                  "While she's loading your dishwasher with coffee mugs and various utensils, you catch her marveling at some of the room’s expensive decorations, which must be impressive for a simple girl like ",
                );
                show(s.girlname, '$girlname');
                text('.');
              }
              text(' ');
              if (s.descroll === 2) {
                text(
                  "You notice how she's really enjoying the high-tech machinery that helps her doing her duties as a cleaning maid.",
                );
              }
              text(' ');
              if (s.descroll === 3) {
                text(
                  'The girl really enjoys working inside your fancy kitchen, which must be an earlier unprecedented experience for a ',
                );
                if (s.body >= 3) {
                  text('woman');
                } else {
                  text('teenager');
                }
                text(' from such a meager background.');
              }
              text(' ');
              s.masterlove += 1;
              text(' ');
              s.happiness += 1;
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.girlroll === 3) {
            text(
              'Right now, she’s tending to some flowers she has brought in from the yard outside. They’re not neatly arranged, but it’s the thought that counts. ',
            );
            s.sedpos = 3;
          }
          text(' ');
          if (s.girlroll === 4) {
            text(
              'You catch her in the living room, resting casually in one of your armchairs. She stands up and continues to perform her half-hearted duties when you enter the room. ',
            );
            s.sedpos = 3;
          }
          text(' ');
          if (s.girlroll >= 5) {
            text(
              ' You find her looking out a window, with a faraway look in her eyes. Her face is marked by a wistful expression, as if contemplating what it would be like to be free again. ',
            );
            s.sedpos = 6;
          }
          text(' ');
        }
        text(' ');
        if (s.happiness <= 9) {
          text(' ');
          show(s.girlnames, '$girlnames');
          html(
            ' dragging her feet between the bathroom and living room, obviously confused and lost in her own thoughts.  <br>' +
              '<br> She seems severely depressed and shows no signs of starting any of her daily chores. ',
          );
          s.sedpos = 2;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.girldo === 3) {
        text(' ');
        if (s.happiness >= 10) {
          text(' ');
          show(s.girlname, '$girlname');
          html(
            ' is a bit uneasy today, moving around randomly and exhibiting a restlessness that negatively affects her daily chores. <br>' +
              '<br>',
          );
          if (s.girlroll <= 1) {
            html(
              'Right now, she’s pulled out the contents from a wardrobe in the bedroom but has trouble sorting it back properly.<br>' +
                '<br>',
            );
            if (s.girlroll2 <= 1) {
              text(
                'You also observe how the insolent girl has managed to scatter around some of your most valuable possessions all over the floor.',
              );
            }
            text(' ');
            if (s.girlroll2 === 2) {
              if (t.respect <= 29) {
                text(
                  'As you enter the chamber, you notice how she hurries to stow away a collection of papers that she was reading – notes containing some very personal information about your brother Joseph. ',
                );
                if (s.defevent === undefined) {
                  t.def = true;
                  t.defscore = 1;
                  s.defevent = 1;
                }
              } else {
                text(
                  "As you enter the chamber, you notice how she's sorting a batch of forgotten papers that once belonged to your brother.",
                );
              }
            }
            text(' ');
            if (s.girlroll2 >= 3) {
              text(
                "You're able to observe the girl for a good ten seconds before she notices you, and during that time, she does absolutely nothing else than just squatting down and idling over the items in front of her. ",
              );
            }
            text(' ');
            s.sedpos = 12;
            text(' ');
          }
          text(' ');
          if (s.girlroll === 2) {
            text(
              'Right now, she’s fiddling with some papers that she tries to fold into animal figures, while sitting in the couch in your living room. ',
            );
            s.sedpos = 1;
          }
          text(' ');
          if (s.girlroll === 3) {
            text('She’s currently lying comfortably in your couch');
            if (s.naked === true) {
              text(', completely naked,');
            } else {
              text(', leisurely resting her eyes and');
            }
            text(" humming a rather disharmonic song that’s popular among today's youths. ");
            s.sedpos = 1;
          }
          text(' ');
          if (s.girlroll === 4) {
            text(
              'She’s begun to clean your bathroom, but is too preoccupied with her own thoughts to manage the task properly. ',
            );
            s.sedpos = 16;
          }
          text(' ');
          if (s.girlroll >= 5) {
            text(
              "Right now, the girl's occupied in the hallway, doing unnecessary things like straightening the mirror, moving the carpet around, and re-hanging your coat a couple of times. ",
            );
            s.sedpos = 20;
          }
          text(' ');
        }
        text(' ');
        if (s.happiness <= 9) {
          text(' ');
          show(s.girlname, '$girlname');
          text(' is lying in your bedroom, staring blankly into the ');
          if (s.bedroom <= 2) {
            text('concrete');
          } else {
            text('decorated');
          }
          text(
            " wall with sad, empty eyes. The girl's depression, caused by your recent abusive behavior, has made her almost catatonic. She's failed to do anything worth mentioning for the last hours. ",
          );
          s.sedpos = 15;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.girldo === 4) {
        text(' ');
        if (s.happiness >= 10) {
          text(" It's still early in the day, but ");
          show(s.girlname, '$girlname');
          text(" has begun to do what's expected of her. ");
          if (s.girlroll <= 1) {
            text('The girl currently occupies herself in the bathroom, where she’s scrubbing your ');
            if (s.bathroom <= 1) {
              text('filthy');
            }
            text(' toilet chair and wiping the window clean. ');
            s.sedpos = 16;
          }
          text(' ');
          if (s.girlroll === 2) {
            text(
              'She’s currently wiping the floor in the hallway, which is dirty from mud pulled in from the street outside. ',
            );
            s.sedpos = 20;
          }
          text(' ');
          if (s.girlroll === 3) {
            text('The ');
            if (s.daycount <= 90) {
              text('newly awakened');
            }
            text(" girl occupies herself in your kitchen, where she's tending to the dishes. ");
            s.sedpos = 8;
            text(' ');
            if (s.mch.kitchen.level <= 0) {
              text(
                'Some cockroaches are crawling unnoticed between her naked feet as she’s working the plates with an old sponge, ridding them from yesterday’s dinner.',
              );
            }
            text(' ');
            if (s.mch.kitchen.level === 1) {
              text(
                'She’s also multi-tasking between the sink and the oven plates, where some coffee is warming up in a silvery pot. ',
              );
            }
            text(' ');
            if (s.mch.kitchen.level2 >= 2) {
              text(
                'She’s using your dishwasher for the task and has her focus on the coffee machine and the microwave that’s warming something edible.',
              );
            }
            text(' ');
          }
          text(' ');
          if (s.girlroll === 4) {
            text(
              'She’s currently killing time in the kitchen by sitting down on one of the chairs, waiting for the coffee pot to start boiling. ',
            );
            s.sedpos = 9;
            text(' ');
            if (s.willpower <= 5) {
              html('<br><br>');
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              text(' ');
              el('em', {}, () => {
                text('Sorry, ');
                show(s.callname, '$callname');
                text(', sorry for just sitting here, I was about to start cleaning the floor.');
              });
            }
            text('  ');
          }
          text(' ');
          if (s.girlroll >= 5) {
            text(
              'She’s currently cleaning the living room by fluffing the pillows, putting away used cigarettes, and removing nutshells and dirt from the floor. ',
            );
            s.sedpos = 3;
          }
          text(' ');
        }
        text(' ');
        if (s.happiness <= 9) {
          text(' ');
          show(s.girlname, '$girlname');
          text(' has just awakened from a restless sleep, but lies totally deprived of action and energy in your ');
          if (s.liveroom === 1) {
            text('old');
            s.happiness -= 1;
          }
          text(
            ' couch. The girl is too depressed to even care for herself, and you find her staring blankly into space as you approach. ',
          );
          s.sedpos = 2;
          html('<br><br>');
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (s.descroll === 1) {
              text('(Faint sobbing)');
            }
            text(' ');
            if (s.descroll === 2) {
              text('(Sobbing)');
            }
            text(' ');
            if (s.descroll === 3) {
              text('(Faint mumblings)');
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.girldo === 5) {
        text(' ');
        if (s.avIn_busy >= 1 || s.avatars <= 1) {
          t.no = true;
        }
        text(' ');
        if (s.happiness >= 10 && t.no !== true) {
          text(' ');
          if (s.avIn_happiness >= 10 && s.avIn_avatarunc === false) {
            text(' ');
            show(s.girlnames, '$girlnames');
            text(' currently working together with ');
            show(s.avIn_girlname, '$avIn_girlname');
            html(', as they perform their early-day chores and taking care of your home.<br><br>');
            if (s.avIn_girldo <= 2) {
              text('While ');
              show(s.girlnames, '$girlnames');
              html(
                ' doing a rather good job, her co-slave is lacking behind and burdens her sister with extra work.<br>' +
                  '<br>',
              );
            }
            text(' ');
            s.avIn_girldo = 5;
            text(' ');
            if (s.girlroll <= 1) {
              text(
                'Right now, you catch the two girls scrubbing the floor and cleaning the toilet seat inside your bathroom, ',
              );
              if (s.bathroom <= 1) {
                text(' which is, to be honest, in serious need of a makeover');
                s.masterlove -= 1;
                s.avIn_masterlove -= 1;
              }
              if (s.bathroom === 2) {
                text(' which seems almost constantly dirty when you have slaves living in your house');
              }
              if (s.bathroom >= 3) {
                text(
                  ' which really needs a daily tending in order to exhibit its fanciness to any guests that might use it',
                );
              }
              text('.');
              s.sedpos = 16;
            }
            text(' ');
            if (s.girlroll === 2) {
              text('You catch the two girls doing the dishes inside your ');
              if (s.mch.kitchen.level <= 0) {
                text('dilapidated');
              }
              text(' kitchen. They’re singing and talking cheerfully together. ');
              s.sedpos = 8;
            }
            text(' ');
            if (s.girlroll === 3) {
              text(
                'Right now, you catch the two girls taking a break in your hallway, where they are talking cheerfully together about an uninteresting subject. ',
              );
              s.sedpos = 20;
            }
            text(' ');
            if (s.girlroll === 4) {
              text('You overhear the girls talking about ');
              action('The Maiden Islands', () => {
                s.history = 8;
                popup('History');
              });
              text(' when you observe them making your bed inside your bedroom. ');
              s.sedpos = 13;
            }
            text(' ');
            if (s.girlroll >= 5) {
              text(
                'You catch them talking about uninteresting gibberish as they’re cleaning the floor inside your living room. ',
              );
              s.sedpos = 3;
            }
            text(' ');
          }
          text(' ');
          if (s.avIn_happiness <= 9 && s.avIn_avatarunc === false) {
            text(' You catch ');
            show(s.girlname, '$girlname');
            text(' comforting and caring for ');
            show(s.avIn_girlname, '$avIn_girlname');
            html(', who’s severely depressed from the abuse she’s been exposed to by you.<br><br>');
            if (s.girlroll === 1) {
              text('They currently occupy the bathroom, where ');
              show(s.avIn_girlname, '$avIn_girlname');
              text(' is standing up and looking into the mirror, while her friend talks comforting words to her. ');
              s.avIn_happiness += 2;
              s.sedpos = 17;
              text(' ');
            }
            text(' ');
            if (s.girlroll === 2) {
              text('You observe how your mentally distraught slave gets her hair combed by ');
              show(s.girlname, '$girlname');
              text(', while both are sitting on your bed inside your bedroom. ');
              s.sedpos = 14;
            }
            text(' ');
            if (s.girlroll >= 3) {
              text('They are currently occupying your ');
              if (s.liveroom <= 1) {
                text('filthy');
              }
              text(' couch in your living room, where ');
              show(s.girlname, '$girlname');
              text(' cuddles ');
              show(s.avIn_girlname, '$avIn_girlname');
              text(' and speaks uplifting words to her. ');
              s.sedpos = 1;
            }
            text(' ');
          }
          text(' ');
          if (s.avIn_avatarunc === true) {
            text(' Currently, ');
            show(s.girlname, '$girlname');
            text(' cares for your other slave, ');
            show(s.avIn_girlname, '$avIn_girlname');
            html(
              ', who has been rendered unconscious.<br><br>' +
                ' They’re occupying your couch in your living room, which acts as a temporary hospital bed. ',
            );
            s.sedpos = 1;
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.happiness >= 10 && t.no === true) {
          text(' ');
          show(s.girlname, '$girlname');
          text(
            ' is close at hand as she’s following you around inside the house, just to show you that she’s available for whatever task you might have in mind this morning. ',
          );
          s.sedpos = 0;
          text(' ');
          if (s.girlroll === 1) {
            text(
              'A set of towels thrown over the girl’s shoulder tell you that she’s ready to take care of any dirt or stains that might come her way. ',
            );
          }
          text(' ');
          if (s.girlroll === 2) {
            text(
              'Her head is almost constantly bent downward, reminding you that she has found, or at least tries to find, her place as a slave in your household.',
            );
          }
          text(' ');
          if (s.girlroll === 3) {
            if (s.willpower >= 30 && s.masterlove <= 19) {
              text(
                'However, you catch an expression of defiance and unwillingness in the girl’s face, which sends a clear signal that her obedience is just some sort of show. ',
              );
            }
          }
          text(' ');
          if (s.girlroll >= 4) {
            if (s.happiness >= 40 || s.masterlove >= 40) {
              html(
                '<br><br>' +
                  ' The girl seems genuinely interested in aiding you – she smiles when you look at her and you notice an eagerness to assist in anything you might command her to do.',
              );
            }
          }
          text(' ');
        }
        text(' ');
        if (s.happiness <= 9 && t.no === true) {
          text(' Despite today’s planned tasks, ');
          show(s.girlname, '$girlname');
          html(
            ' is too depressed to even care about the anger you might exhibit if she doesn’t fulfill what’s expected of her.<br>' +
              '<br>',
          );
          if (s.sleep === 1) {
            text('The girl has crawled into a fetal position and lies motionless in your bed. ');
            s.sedpos = 15;
          }
          text(' ');
          if (s.sleep === 2) {
            text('The girl lies in the guestroom, motionless and crawled into a fetal position. ');
            s.sedpos = 25;
          }
          text(' ');
          if (s.sleep === 3) {
            text(
              'The girl lies on her designated spot on the floor in your bedroom. She’s motionless and stares blankly into space. ',
            );
            s.sedpos = 15;
          }
          text(' ');
          if (s.sleep >= 4) {
            text('The girl is currently slouched over your sofa inside the living room. ');
            s.sedpos = 3;
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.girldo >= 6) {
        text(' ');
        if (s.happiness >= 10) {
          text(' ');
          show(s.girlname, '$girlname');
          text(' has been active for several hours with cleaning, ');
          if (s.foodm >= 1) {
            text('cooking,');
          } else {
            text('sorting out some trash,');
          }
          text(' and doing her chores, just like a good ');
          show(t.callit, '_callit');
          html(' should. <br><br>');
          if (s.girlroll === 1) {
            text(
              "Right now, she’s down on her knees, scrubbing the floor in your hallway. When she notices that you're watching, ",
            );
            show(s.girlname, '$girlname');
            text(
              ' suggestively sticks her tushy out, hoping that it will make you even more satisfied with her work. ',
            );
            if (t.npc.masterlove <= 19 || t.npc.scarefactor >= 4) {
              text(
                "There's however no question she'd doing it out of pure obedience and not because she actually likes you.",
              );
            }
            s.sedpos = 21;
          }
          text(' ');
          if (s.girlroll === 2) {
            if (s.foodm >= 1) {
              text('She’s currently in your kitchen, working on a pork stew that smells wonderful');
              s.sedpos = 10;
            } else {
              text('She’s currently trying to get some stains of the carpet in the living room');
              s.sedpos = 3;
            }
            text('.');
          }
          text(' ');
          if (s.girlroll === 3) {
            text(
              'She’s currently scrubbing the inside of your toilet with a raspy sponge and shows no visible disgust as her hands are drenched in ',
            );
            if (s.bathroom <= 2) {
              text('old piss-water');
            } else {
              text('the brown flushing water');
            }
            text('.');
            s.sedpos = 16;
          }
          text(' ');
          if (s.girlroll === 4) {
            text('She’s currently mopping your ');
            if (s.liveroom <= 1) {
              text('filthy');
            }
            html(
              ' living room, which smells surprisingly fresh from her perfect mix of water, detergent, and perfumed oils.<br>' +
                '<br>',
            );
            s.sedpos = 3;
            if (s.descroll === 1) {
              text(
                'You also inhale the natural scent from a bucket of fresh wildflowers that stand on a table opposite the couch, plucked this morning from the yard outside.',
              );
            }
            text(' ');
            if (s.descroll === 2) {
              text(
                'You bask in the small details that her perfectionism adds to your room – the neatly arranged pillows, the absence of crumbs on the floor, and how she’s placed your possessions in organized lines that make it easy to inventory what you have, and to take whatever you need for the day.',
              );
            }
            text(' ');
            if (s.descroll === 3) {
              text(
                'You’re pleased to see how she’s managed to wipe all your polished surfaces without leaving a single line of dirt. Everything is spotless.',
              );
            }
            text(' ');
            if (s.phase1spec2 === false) {
              html('<br><br>');
              show(s.girlnames, '$girlnames');
              html(' efforts has increased your <strong>Influence (+5)</strong>!');
              s.credit += 5;
              text(' ');
              s.phase1spec2 = true;
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.girlroll >= 5) {
            html(
              'She’s currently catching her breath after doing an hour-long session inside your bathroom, but you’re embraced by the girl’s service-mindedness the moment you approach her.<br>' +
                '<br>',
            );
            s.sedpos = 17;
            el('b', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text(' ');
              if (s.descroll === 1) {
                text('How can I serve you, ');
                show(s.callname, '$callname');
                text('? Tell me what you want me to do.');
              }
              text(' ');
              if (s.descroll === 2) {
                if (
                  s.phase1spec3 === false &&
                  s.morningblow === false &&
                  s.hascummed === false &&
                  s.nooralday === false &&
                  s.scarefactor <= 0
                ) {
                  text('There, I’m done with your bathroom, ');
                  show(s.callname, '$callname');
                  text(', perhaps you want to empty yourself inside my mouth now?');
                  s.promisedoral = true;
                  html('<br><br>');
                  el('b', {}, () => {
                    el('em', {}, () => {
                      text('Special event – ');
                      show(s.girlname, '$girlname');
                      text(
                        ' has promised you oral sex and will be much easier to persuade for the rest of the day when suggesting that type of intercourse!',
                      );
                    });
                  });
                  text(' ');
                  s.phase1spec3 = true;
                } else {
                  text("There, I hope you're satisfied with my chores, ");
                  show(s.callname, '$callname');
                  text('. I so much enjoy being your maid. Thank you.');
                }
              }
              text(' ');
              if (s.descroll === 3) {
                text('Is there anything I can do to serve you, ');
                show(s.callname, '$callname');
                text('? I’ll continue with my chores right away if you want me to.');
              }
              text(' ');
            });
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.happiness <= 9) {
          text(' ');
          show(s.girlname, '$girlname');
          text(
            ' has really tried to get her morning duties going, but she’s too mentally broken to initiate something that lasts for longer than two minutes before falling back down on the couch. Your maid is severely depressed and needs some loving affection to feel better! ',
          );
          s.sedpos = 2;
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.girlphase === 2 && s.girldo !== -99 && t.nono !== true && t.stopall !== true) {
      text(' ');
      s.sleeps = false;
      text(' ');
      if (s.girldo <= 0) {
        text(' ');
        if (s.happiness >= 10) {
          text(' ');
          show(s.girlname, '$girlname');
          html(
            ' is just lollygagging around the house, doing absolutely nothing that even remotely qualifies as a chore.<br>' +
              '<br>',
          );
          if (s.girlroll <= 1) {
            text(' ');
            if (s.avIn_busy === 1 && s.avIn_dayblock === 5) {
              t.ok = true;
            }
            text(' ');
            if (s.avIn_busy === 0) {
              t.ok = true;
            }
            text(' ');
            if (s.avatars === 2 && s.avIn_happiness >= 10 && s.avIn_girldo >= 4 && t.ok === true) {
              text(' The past hour, she’s disturbed ');
              show(s.avIn_girlname, '$avIn_girlname');
              text(' on several occasions as your much-more-obedient slave tries to do her household duties. ');
              s.sedpos = 0;
              t.defscore = 2;
              text(' ');
              if (s.defevent === undefined) {
                t.def = true;
                t.defscore = 1;
                s.defevent = 1;
              }
              text(' ');
            } else {
              text(
                ' Currently, she’s spent over an hour inside the bathroom busy with only The Two Moons knows what. ',
              );
              s.sedpos = 17;
              if (s.defevent === undefined) {
                t.def = true;
                t.defscore = 1;
                s.defevent = 1;
              }
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.girlroll === 2) {
            text(
              'Right now, she’s sitting in your couch in the living room, drumming her legs and singing an obnoxious song that’s popular on the Ikaanian radio stations. ',
            );
            s.sedpos = 1;
          }
          text(' ');
          if (s.girlroll === 3) {
            text(
              "Right now, she's drawing some worthless gibberish and making doodles on an old notepaper of yours, while sitting on the couch in your living room. ",
            );
            s.sedpos = 1;
            text(' ');
          }
          text(' ');
          if (s.girlroll === 4) {
            html(
              'She’s found an old stash of books, which she’s been rummaging through for something interesting to read.<br>' +
                '<br>',
            );
            s.sedpos = 4;
            if (s.girlroll2 === 1) {
              text(
                "The girl's currently reading an old Raanic magazine about the Zandi Expedition – a group of scientists and soldiers that mysteriously disappeared while investigating old ruins in Raana's northern hemisphere. ",
              );
              if (s.phase2spec2 === false) {
                html('<br><br>');
                el('b', {}, () => {
                  show(s.girlname, '$girlname');
                  text(':');
                });
                html('<em> This is really interesting. I love this story and everything about it!</em><br><br>');
                el('b', {}, () => {
                  el('em', {}, () => {
                    text('The information has increased ');
                    show(s.girlnames, '$girlnames');
                    html(' <strong>Academics skill</strong> by one point!');
                  });
                });
                text(' ');
                s.av_aca += 1;
                text(' ');
                s.phase2spec2 = true;
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.girlroll2 === 2) {
              text(
                'You notice how the girl has devoted herself to an old bestseller book that sold thousands of copies a couple of years ago.',
              );
            }
            text(' ');
            if (s.girlroll2 === 3) {
              text(
                'The girl currently reads a chapter about raft and shipbuilding from an old encyclopedia about wilderness survival.',
              );
            }
            text(' ');
            if (s.girlroll2 === 4) {
              if (s.av_aca >= 35) {
                text(
                  "The girl's currently eyeing through a book about the Third World War that happened back on Earth during the 21-century.",
                );
              } else {
                text('The girl currently studies an old book about earthly fashion in the 1960s.');
              }
            }
            text(' ');
          }
          text(' ');
          if (s.girlroll >= 5) {
            text('She’s currently ');
            if (s.sleep === 2) {
              text('inside the guestroom');
            } else {
              text('lying on one of the beds');
            }
            text(', trying to figure out what to do while moaning and sighing out of boredom. ');
            s.sedpos = 23;
            text(' ');
          }
          text(' ');
          if (s.girlroll === 2 || s.girlroll === 3 || s.girlroll === 5) {
            t.girlo = true;
          }
          text(' ');
          if (
            s.masterlove <= 49 &&
            s.willpower >= 40 &&
            t.girlo === true &&
            s.defevent === undefined &&
            s.afraid <= 2 &&
            s.traitdom >= 51
          ) {
            t.def = true;
            s.defevent = 1;
            t.ran = random(1, 5);
            html('<br><br> The girl looks up at you and speaks out in an irritated voice: <br><br>');
            el('em', {}, () => {
              text(' ');
              if (t.ran === 1) {
                text("(Burp)… Fuck, I'm so bored right now. This house really needs to get some… I don’t know. Soul? ");
              }
              text(' ');
              if (t.ran === 2) {
                if (s.girlroll === 2) {
                  text(
                    '"Touch in the night! Dam-Di-Dam…" Ehm… Yeah? What the fuck do you want? I\'m having some private time right now.',
                  );
                } else {
                  text(
                    "Hey, I'm having a private moment here now, okay? It's getting late. Kinda. So I've done all my morning chores already.",
                  );
                }
              }
              text(' ');
              if (t.ran === 3) {
                text(
                  "Hello? What do you want? Oh, your face reminds me. I broke something. Gotta get that fixed right away because it's rather important.",
                );
                t.noo = true;
              }
              text(' ');
              if (t.ran === 4) {
                text("Yeah? Make it quick. I'm having some time off right now.");
              }
              text(' ');
              if (t.ran === 5) {
                text("What's wrong with you, sneaking up on me like that. Okay, what do you want?");
              }
              text(' ');
            });
            text(' ');
            if (t.noo === true) {
              html('<br><br>');
              el('strong', {}, () => {
                text('35 dollars removed from your Inventory! ');
                s.cash -= 35;
                text(' ');
                t.defscore = 2;
                text(' ');
              });
            }
            text(' ');
          }
          text(' ');
          if (
            s.masterlove <= 49 &&
            s.willpower >= 40 &&
            t.girlo === true &&
            s.defevent === undefined &&
            s.afraid <= 2 &&
            t.ran99 <= 2 &&
            s.girlid !== 1 &&
            s.daysa >= 3
          ) {
            t.def = true;
            s.defevent = 1;
            t.ran = random(1, 5);
            html('<br><br> The girl looks up at you and speaks out: <br><br>');
            el('em', {}, () => {
              text(' ');
              if (t.ran === 1) {
                text(
                  "Man… I feel really tired today… I hope you don't have anything planned for this girl will just stay here relaxing until evening.",
                );
              }
              text(' ');
              if (t.ran === 2) {
                if (s.girlroll === 2) {
                  text('"Humm… Humm… Wanna fly with me… To Atlantica… Wa…" Yes? What is it? Can\'t you see I\'m busy?');
                } else {
                  text("Yeah? Ehm, I'm kinda busy here. Still recovering. Make it quick.");
                }
                text(' ');
              }
              text(' ');
              if (t.ran === 3) {
                text(
                  'Yeah, what is it? Oh, speaking of something important. I kinda spoiled all the toilet paper. So, I threw the entire bunch away. You gotta go buy some new A.S.A.P. Okay? ',
                );
                t.noo3 = true;
              }
              text(' ');
              if (t.ran === 4) {
                text(
                  "I really need to get out of this fucking house. Hey, why don't we head to the Golden Dragon? I'd really like that. I'll turn into a real bitch if you refuse to take me. Besides, I've earned it. Your attitude hasn't been the best lately.",
                );
              }
              text(' ');
              if (t.ran === 5) {
                text(
                  'Oh, just the person I wanted to talk to. I broke the buttons on the oven earlier when I tried to make some hot chocolate. You need to fix that today. It doesn’t work at all. ',
                );
                if (s.girlid === 9) {
                  text('Okay, hombre?');
                }
                t.noo3 = true;
              }
              text(' ');
            });
            text(' ');
            if (t.noo3 === true) {
              html('<br><br>');
              el('strong', {}, () => {
                text('25 dollars removed from your Inventory! ');
                s.cash -= 25;
                text(' ');
                t.defscore = 2;
                text(' ');
              });
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.happiness <= 9) {
          text(' ');
          show(s.girlname, '$girlname');
          text(
            " lies motionless in the sofa in your living room. She's severely depressed and shows no signs of getting up any time soon. ",
          );
          s.sedpos = 2;
          text(' ');
          if (s.avatars === 2 && s.avIn_happiness >= 10 && s.avIn_avatarunc === false && s.avIn_busy === 0) {
            html('<br><br>Thankfully, ');
            show(s.avIn_girlname, '$avIn_girlname');
            text(' regularly supervises her distraught sister, supplying her with blankets and drinks.  ');
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.girldo === 1) {
        text(' ');
        if (s.happiness >= 10) {
          text(' ');
          show(s.girlname, '$girlname');
          html(
            " has tried to get on with her day but there's a stubborn laziness that makes her chores disorganized and sloppy.<br>" +
              '<br>',
          );
          if (s.girlroll === 1) {
            text("The girl's currently occupying the couch in your living room");
            if (s.naked === true) {
              text(', butt naked');
            }
            text(', where she tries to fold some blankets and bedsheets. ');
            s.sedpos = 1;
            text(' ');
            if (
              s.avatars === 2 &&
              s.avIn_happiness >= 10 &&
              s.avIn_avatarunc === false &&
              s.avIn_girldo >= 4 &&
              s.avIn_busy === 0
            ) {
              show(s.avIn_girlname, '$avIn_girlname');
              text(' has passed through occasionally and demonstrated how it’s done – but ');
              show(s.girlname, '$girlname');
              text(' still fails to do it properly.');
            }
          }
          text(' ');
          if (s.girlroll === 2) {
            text('She’s currently taking a break and ');
            if (s.girlroll2 === 1) {
              text('lies on one of the beds inside your guestroom');
              if (s.naked === true) {
                text(', completely naked under a thin blanket');
              }
              text('. ');
              s.sedpos = 23;
            }
            text(' ');
            if (s.girlroll2 === 2) {
              text('reads an old magazine about fashion and culture among Ikaanos’ socialites. ');
              s.sedpos = 4;
            }
            text(' ');
            if (s.girlroll2 === 3) {
              text('devotes some time to herself by cutting her fingernails with a scissors inside your bathroom. ');
              s.sedpos = 17;
            }
            text(' ');
            if (s.girlroll2 === 4) {
              text('devotes all her time to her feet by cutting toenails and doing some basic pedicure. ');
              s.sedpos = 17;
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.girlroll === 3) {
            text('She’s currently inside your ');
            if (s.mch.kitchen.level <= 0) {
              text('shabby');
            }
            text(' kitchen, drinking a glass of water. ');
            if (s.naked === true) {
              text("She's standing there all naked, looking like an obedient slave.");
            }
            text(' ');
            s.sedpos = 9;
          }
          text(' ');
          if (s.girlroll === 4) {
            text(
              'She’s currently doing her hair inside your bathroom. But it’s taking an awfully long time – the girl must have combed through her hair for over an hour by now. ',
            );
            s.sedpos = 17;
          }
          text(' ');
          if (s.girlroll >= 5) {
            text('You catch ');
            show(s.girlname, '$girlname');
            text(' inside your kitchen, where she’s eating some nuts that she’s found in an old cupboard.');
            s.hunger += 10;
            text(' ');
            s.sedpos = 11;
            if (s.girlroll2 === 4 && s.nomorew !== true) {
              s.aw += 1;
              html('<br><br>');
              el('b', {}, () => {
                el('em', {}, () => {
                  show(s.girlname, '$girlname');
                  text(' has gained weight due to her frequent snacking!');
                });
              });
              text(' ');
              s.nomorew = true;
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.happiness <= 9) {
          text(' ');
          show(s.girlname, '$girlname');
          text(
            ' is too depressed to care for anything. She’s lying motionless inside your guestroom, her eyes filled up with tears. ',
          );
          s.sedpos = 25;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.girldo === 2) {
        text(' ');
        if (s.happiness >= 10) {
          text(' ');
          show(s.girlnames, '$girlnames');
          html(
            ' doing some chores around your house but fails to organize herself enough to initiate a larger project on her own. <br>' +
              '<br>',
          );
          if (s.girlroll === 1) {
            text('She’s currently sitting comfortably in your couch in the living room');
            if (s.naked === true) {
              text(', with no clothes on');
            }
            text(', looking around at the ');
            if (s.liveroom === 1) {
              text('decrepit walls and sagging ceiling above her head');
            } else {
              text('wall hangings and newly painted ceiling above her');
            }
            text('. ');
            s.sedpos = 1;
          }
          text(' ');
          if (s.girlroll === 2) {
            text(
              'She’s currently trying to kill time by doing a leisurely sweep with the floor brush in your living room. ',
            );
            s.sedpos = 3;
          }
          text(' ');
          if (s.girlroll === 3) {
            text(
              'She’s currently taking a break inside your guestroom but has left a broomstick outside the door, implying that there’s some sort of household task in the making. ',
            );
            s.sedpos = 23;
          }
          text(' ');
          if (s.girlroll === 4) {
            text(
              'Right now, she’s at work cleaning your boots in the hallway, by clearing them from dried mud and applying water-repellent shoe cream from an old jar. ',
            );
            if (s.naked === true) {
              text(
                "She's completely naked and you get a pleasant look at her outstretched ass before she notices you.",
              );
            }
            text(' ');
            s.sedpos = 21;
          }
          text(' ');
          if (s.girlroll === 5) {
            text(' ');
            if (s.avatars >= 2 && s.avIn_busy === 0 && s.apavatars >= 1 && s.place1 === 2 && s.defevent === undefined) {
              t.okteam = true;
            }
            text(' ');
            if (s.weatherroll >= 8 && t.ran99 <= 2 && t.okteam === true) {
              text(
                " However, due to the ongoing heatwave, she's at least taken the initiative to start a water war together with the other girls in your household, which has improved their mood somewhat. The girls have just finished and ",
              );
              show(s.girlname, '$girlname');
              html(' steps into the hallway, soaking wet. <br><br>');
              show(s.avIn_girlnames, '$avIn_girlnames');
              html(' <strong>Happiness (1)</strong> has increased!');
              s.avAp_happiness += 1;
              text(' ');
              if (s.place1 === 2 && s.avAp_busy === 0) {
                html('<br>');
                show(s.avAp_girlnames, '$avAp_girlnames');
                html(' <strong>Happiness (+1)</strong> has increased!');
                s.avAp_happiness += 1;
              }
              text(' ');
              if (s.place2 === 2 && s.avAp2_busy === 0) {
                html('<br>');
                show(s.avAp2_girlnames, '$avAp2_girlnames');
                html(' <strong>Happiness (+1)</strong> has increased!');
                s.avAp_happiness += 1;
              }
              text(' ');
              if (s.place3 === 2 && s.avAp3_busy === 0) {
                html('<br>');
                show(s.avAp3_girlnames, '$avAp3_girlnames');
                html(' <strong>Happiness (+1)</strong> has increased!');
                s.avAp_happiness += 1;
              }
              text(' ');
              if (s.place4 === 2 && s.avAp4_busy === 0) {
                html('<br>');
                show(s.avAp4_girlnames, '$avAp4_girlnames');
                html(' <strong>Happiness (+1)</strong> has increased!');
                s.avAp_happiness += 1;
              }
              text(' ');
            } else {
              text(
                ' She’s currently occupied with a minor task in the hallway, where she’s brushing your coat and clearing it from dirt and animal hair.  ',
              );
            }
            text(' ');
            s.sedpos = 20;
          }
          text(' ');
        }
        text(' ');
        if (s.happiness <= 9) {
          text(' ');
          show(s.girlname, '$girlname');
          text(
            ' currently occupies your couch, thrown into a state of depression. She needs some cheering up as there’s no mental energy left for her to initiate any project whatsoever. ',
          );
          s.sedpos = 2;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.girldo === 3) {
        text(' ');
        if (s.happiness >= 10) {
          text(' Right now, ');
          show(s.girlname, '$girlname');
          text(" occupies herself with her master's laundry. You find the girl  ");
          s.sedpos = 18;
          text(' ');
          if (s.bathroom === 4) {
            s.girlroll += 5;
          }
          text(' ');
          if (s.girlroll === 1) {
            text('hanging your underpants on a line inside the guestroom');
          }
          text(' ');
          if (s.girlroll === 2) {
            text('folding some clean underpants after having washed them in a copper sink');
          }
          text(' ');
          if (s.girlroll >= 3 && s.girlroll <= 5) {
            text('washing your shirts in a copper sink');
          }
          text(' ');
          if (s.girlroll === 6 || s.girlroll === 7) {
            text('sitting down in front of the washing machine, mesmerized by the moving drum inside.');
          }
          text(' ');
          if (s.girlroll >= 8) {
            text('folding your shirts while waiting for the washing machine to finish its program.');
          }
          text(' ');
          if (s.bathroom === 1) {
            text(
              ' inside your dilapidated bathroom. The girl must take deep breaths to maintain a professional attitude, as the room’s decrepitude makes her very nauseous. ',
            );
          }
          text(' ');
          if (s.bathroom === 2) {
            text('inside your bathroom.');
          }
          text(' ');
          if (s.bathroom === 3) {
            text('inside your opulent bathroom, where the chamber’s moisture controllers help with drying clothes.');
          }
          text(' ');
          if (s.bathroom === 4) {
            text(
              ' The girl looks like a small fairy, trapped inside a treasure chamber of luxurious decadence, and she cannot hide the awestruck expression that lingers in her face as she moves around inside your bathroom. ',
            );
          }
          text(' ');
          if (s.masterlove >= 80 || setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) >= 45) {
            html('<br><br>You catch ');
            show(s.girlname, '$girlname');
            text(' sniffing your dirty underpants right before she becomes aware of your presence.');
          }
          text(' ');
        }
        text(' ');
        if (s.happiness <= 9) {
          text(' ');
          show(s.girlnames, '$girlnames');
          text(
            " supposed to be doing your laundry today, but she's too depressed to care for her master’s clothes. Instead, the girl occupies one of the beds inside the guestroom, where she's shifting through bouts of sobbing and restless naps. ",
          );
          s.sedpos = 25;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.girldo === 4) {
        text(' ');
        if (s.happiness >= 10) {
          text(' ');
          if (s.girlroll <= 3) {
            text(' ');
            if (s.foodm >= 1 && s.daycount <= 140) {
              text(' ');
              show(s.girlnames, '$girlnames');
              text(' currently preparing today’s dinner. She’s working in your ');
              if (s.mch.kitchen.level <= 0) {
                text('dirty');
              }
              text(
                ' kitchen and tries to multitask between the coffeepot, the simmering stew and the oven, where a nice set of ribs are slowly roasted with herbs and fresh vegetables. ',
              );
              if (s.naked === true) {
                text("Your slave's doing all this completely naked, adding a fantastic air of eroticism to the scene.");
              }
              text(' ');
              s.sedpos = 11;
              text(' ');
            } else {
              text(' ');
              show(s.girlname, '$girlname');
              text(
                " currently occupies herself with cleaning the drain inside your kitchen. Splashing water has covered the girl's ",
              );
              if (s.naked === true) {
                text('naked ');
              }
              html(
                "body in a curtain of wetness that's surprisingly appealing to look at. <br><br>" +
                  'A hue of grime adds further to the sexy tom-boyish scene in front of you. ',
              );
              s.sedpos = 111;
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.girlroll === 4) {
            text(' ');
            if (s.foodm >= 1) {
              text(' ');
              show(s.girlnames, '$girlnames');
              html(
                ' currently occupied with today’s dinner and all the other chores a kitchen demands of a faithful maid. <br>' +
                  '<br>',
              );
              s.sedpos = 10;
              if (s.girlroll2 === 1) {
                text('Right now, she’s making sure the coffee will taste just the way you want it.');
              }
              text(' ');
              if (s.girlroll2 === 2) {
                text('Right now, she’s tending to the stew that will feed you and ');
                if (s.avatars >= 2) {
                  text('your slaves');
                } else {
                  text('your slave (if you allow ');
                  if (s.avatars >= 2) {
                    text('them');
                  } else {
                    text('her');
                  }
                  text(' to eat) for the rest of the day.');
                }
              }
              text(' ');
              if (s.girlroll2 === 3) {
                text('Right now, she’s making sure that the juicy meat inside the oven isn’t over-grilled. ');
              }
              text(' ');
              if (s.girlroll2 === 4) {
                text('Right now, she’s putting back all the herbs and other ingredients that’s been used in the ');
                if (s.avatars === 2) {
                  text('girls’');
                } else {
                  text('girl’s');
                }
                text(' cooking.');
              }
              text(' ');
            } else {
              text(' Currently, ');
              show(s.girlname, '$girlname');
              text(' uses a broomstick to sweep the kitchen floor. ');
              s.sedpos = 111;
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.girlroll === 5) {
            if (s.foodm >= 1) {
              text(' ');
              show(s.girlnames, '$girlnames');
              text(' currently setting the table inside your kitchen in preparation for today’s dinner. ');
              s.sedpos = 10;
              text(' ');
            } else {
              text(' ');
              show(s.girlnames, '$girlnames');
              text(
                ' currently occupied with cleaning your adventure gear. She has arranged everything inside your kitchen and goes through leather straps, pouches, and your boots, just to make sure nothing’s broken or loose. ',
              );
              s.sedpos = 111;
              text(' ');
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.happiness <= 9) {
          text(' ');
          show(s.girlname, '$girlname');
          text(
            ' is severely depressed and lacks the energy to start any projects or undertake what’s expected of her. Your recent abuse has mentally devastated her, and she’s in need of tenderness and comfort to feel better. She’s currently lying motionless inside your bedroom. ',
          );
          s.sedpos = 15;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.girldo === 5) {
        text(' ');
        if (s.happiness >= 10) {
          text(' Right now, ');
          show(s.girlnames, '$girlnames');
          html(
            ' cultivating her skills – either genuinely interested or timorous enough to understand that it will be in her best interest to stay well-informed and useful for her master. <br>' +
              '<br>',
          );
          if (s.focus === 0) {
            html(
              '<strong>The girl doesn’t have an educational focus!</strong>' +
                " She's currently reading some random magazines in the living room. ",
            );
            s.sedpos = 4;
          }
          text(' ');
          if (s.focus === 1) {
            text(' ');
            if (s.girlroll === 1) {
              text(' ');
              s.sedpos = 30;
              text(' She’s currently trying to increase her martial prowess by ');
              if (s.descroll === 1) {
                text('boxing at a home-made punching bag outside in the yard');
              }
              text(' ');
              if (s.descroll === 2) {
                text('running around in circles outside in the yard');
              }
              text(' ');
              if (s.descroll === 3) {
                text('doing squats and pushups outside in the yard');
              }
              text(' ');
              if (s.weatherroll <= 2 || s.weatherroll >= 8) {
                text(', despite the terrible weather');
                s.tempstamina -= 3;
                if (s.tempstamina <= 0) {
                  s.tempstamina = 2;
                }
              }
              text('. ');
              if (s.weatherroll >= 4 && s.weatherroll <= 7) {
                text('Trails of sweat are streaming down her face, making the ');
                if (s.body <= 2) {
                  text('teenage');
                }
                text(' girl glister like an enchanted fairy.');
              }
              text(' ');
            }
            text(' ');
            if (s.girlroll === 2) {
              text(
                "The girl's currently inside, sitting at the sofa in the living room, where she’s inspecting some broken weapon parts just to learn more about how a firearm works. ",
              );
              s.sedpos = 1;
            }
            text(' ');
            if (s.girlroll === 3) {
              text(
                'She’s currently trying to increase her martial prowess by doing sit-ups and squats in your bedroom.',
              );
              if (s.descroll === 1) {
                text(
                  ' The girl’s body streams with sweat as she’s pushing herself closer and closer to her physical limits. You’re turned on by the scene!',
                );
                s.cumbuild += 1;
              }
              s.sedpos = 14;
            }
            text(' ');
            if (s.girlroll === 4) {
              text(
                'She’s currently occupied with practicing her balance by trying to stand on one leg and doing squats in that position. The girl’s using your living room as her training grounds. ',
              );
              s.sedpos = 3;
            }
            text(' ');
            if (s.girlroll === 5) {
              text(
                'She’s currently in your guestroom, working on her flexibility by stretching her arms and legs into impressive positions. ',
              );
              s.sedpos = 24;
            }
            text(' ');
            if (s.descroll === 1 && s.phase2spec1 === false) {
              html('<br><br>');
              if (s.girlroll !== 2 && s.av_str <= 79) {
                text(' ');
                show(s.girlnames, '$girlnames');
                html(' discipline has increased her <strong>STRENGTH (+1)</strong>! ');
                s.av_str += 1;
                text(' ');
                s.tempstamina -= 5;
                text(' ');
                if (s.tempstamina <= 0) {
                  s.tempstamina = 2;
                }
                text(' ');
              }
              text(' ');
              if (s.girlroll === 2 && s.av_ranged <= 119) {
                text(' ');
                show(s.girlnames, '$girlnames');
                html(' studies have increased her <strong>Ranged combat skill (+1)!</strong> ');
                s.av_ranged += 1;
                text(' ');
              }
              text(' ');
              s.phase2spec1 = true;
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.focus === 2) {
            text(' ');
            s.sedpos = 4;
            text(' ');
            if (s.girlroll === 3) {
              text(
                "The girl's currently reading an old history book from Earth, and you see a huge centerfold map of  ",
              );
              if (s.descroll === 1) {
                text('Scandinavia, showing the migration and raiding routes of the old Vikings.');
              }
              text(' ');
              if (s.descroll === 2) {
                text(
                  '19th century Africa. She’s obviously trying to understand the political works of the colonial age, over half a millennia ago, on a planet only heard about in tales of myth and from pixelated entertainment recordings.',
                );
              }
              text(' ');
              if (s.descroll === 3) {
                text(
                  'North America during the civil war. She’s trying to figure out the political events that led up to the outbreak of this mythical conflict, that has many similarities with the recent war between Kingdom of David and Ikaanos on Raana.',
                );
              }
              text(' ');
            }
            text(' ');
            if (s.girlroll === 4) {
              text('The girl indulges herself in a picturesque history book that details ');
              if (s.descroll === 1) {
                text('the outbreak of the Third World War between the Trans-Asian countries and NATO in 2048.');
              }
              text(' ');
              if (s.descroll === 2) {
                text('the tales of the first settlers who came to Raana and established The Kingdom of David. ');
              }
              text(' ');
              if (s.descroll === 3) {
                text(
                  'the great famine of 2059, that led to billions of deaths and ultimately ended The Third World War back on Earth.',
                );
              }
              text(' ');
            }
            text(' ');
            if (s.girlroll === 5) {
              show(s.girlname, '$girlname');
              text(
                " occupies herself with studying geographical charts over the Irendorian continent – the large landmass that holds Raana's human civilization. They are highly detailed; one last inheritance from the Mastersphere before its long-range graphical sensors malfunctioned. ",
              );
            }
            text(' ');
            if (s.descroll === 1 && s.phase2spec1 === false) {
              html('<br><br>');
              if (s.girlroll !== 1) {
                text(' ');
                el('b', {}, () => {
                  el('em', {}, () => {
                    show(s.girlnames, '$girlnames');
                    html(' studies have increased her <b>Academics skill</b> by one point!');
                  });
                });
                text(' ');
                s.av_aca += 1;
                text(' ');
              }
              text(' ');
              if (s.girlroll === 1) {
                text(' ');
                el('b', {}, () => {
                  el('em', {}, () => {
                    show(s.girlnames, '$girlnames');
                    html(' studies have increased her <b>Domestic skill</b> by one point!');
                  });
                });
                text(' ');
                s.av_domestic += 1;
                text(' ');
              }
              text(' ');
              s.phase2spec1 = true;
              text(' ');
            }
            text('  ');
          }
          text(' ');
          if (s.focus === 3) {
            text(' ');
            if (s.girlroll === 1) {
              text(
                'The girl reads through an old book that she found, detailing computer hardware, physics, and sub-atomic technology. It seems to be very interesting.',
              );
            }
            text(' ');
            if (s.girlroll >= 2) {
              text(
                "The girl has found some magazines and notes from your uncle, detailing the capabilities of nanite technology and other interesting subjects. They don’t delve into real professional matters but are an interesting read that'll keep her focus tuned. ",
              );
            }
            text(' ');
            if (s.descroll === 1 && s.phase2spec1 === false) {
              html('<br><br>');
              if (s.girlroll === 1) {
                text(' ');
                el('b', {}, () => {
                  el('em', {}, () => {
                    show(s.girlnames, '$girlnames');
                    html(' studies have increased her <b>Science skill</b> by one point!');
                  });
                });
                text(' ');
                s.av_tech += 1;
                text(' ');
              }
              text(' ');
              s.phase2spec1 = true;
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.focus === 4) {
            text(' ');
            if (s.girlroll === 1) {
              show(s.girlnames, '$girlnames');
              text(
                ' studying the works of Raanic economists, attempting to learn more effective methods on how to run a household and manage its economy. ',
              );
            }
            text(' ');
            if (s.girlroll >= 2) {
              text(
                "The girl's currently reading up on some old cooking books, hoping to learn a few new recipes that she might try ",
              );
              if (s.foodm >= 1) {
                text('for tonight’s dinner');
              } else {
                text('whenever you decide to buy more food for your household');
              }
              text('.');
            }
            text(' ');
            if (s.descroll === 1 && s.phase2spec1 === false) {
              html('<br><br>');
              if (s.girlroll === 1) {
                text(' ');
                el('b', {}, () => {
                  el('em', {}, () => {
                    show(s.girlnames, '$girlnames');
                    html(' studies have increased her <b>Domestic skill</b> by one point!');
                  });
                });
                text(' ');
                s.av_domestic += 1;
                text(' ');
              }
              text(' ');
              s.phase2spec1 = true;
              text(' ');
            }
            text('  ');
          }
          text(' ');
          if (s.focus === 5) {
            text(' ');
            if (s.girlroll === 1) {
              show(s.girlnames, '$girlnames');
              text(
                ' currently practicing a combination of dancing and acrobatic moves. She twirls around for five minutes at a time and stretches her legs between each session.  ',
              );
              if (s.descroll === 1 && s.phase2spec1 === false) {
                html('<br><br>');
                el('b', {}, () => {
                  el('em', {}, () => {
                    show(s.girlnames, '$girlnames');
                    html(' training has increased her <b>Dancing skill</b> by one point!');
                  });
                });
                text(' ');
                s.av_dancing += 1;
                text(' ');
                s.phase2spec1 = true;
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.girlroll >= 2) {
              show(s.girlname, '$girlname');
              text(' ');
              if (s.ownenter === true) {
                html(
                  'has put on <em>Wonderful Kittens</em>' +
                    ', a dance show that’s very popular among Ikaanian youth, and tries to copy the moves made by the teenage performers',
                );
              } else {
                text(
                  'practices her dancing moves but is too unfocused to perform adequately enough to increase her skills.',
                );
              }
              text(' ');
            }
            text(' ');
          }
          text('  ');
        }
        text(' ');
        if (s.happiness <= 9) {
          text(' You notice how ');
          show(s.girlname, '$girlname');
          html(
            ' has tried to find the drive to sharpen her skills by opening a book, but the girl is too depressed to even begin grasping an educational situation and has resorted do staring blankly into space.<br>' +
              '<br>' +
              ' Your slave is severely depressed and needs some cheering up! She’s currently lying in your couch doing nothing. ',
          );
          s.sedpos = 2;
          text(' ');
        }
        text('  ');
      }
      text(' ');
      if (s.girldo >= 6) {
        text(' ');
        if (s.happiness >= 10) {
          text(' ');
          if (s.girlroll <= 2) {
            text(' ');
            s.sedpos = 13;
            text(' ');
            show(s.girlnames, '$girlnames');
            html(
              ' currently involved with some physical exercise inside your bedroom, just to be more adept at enduring whatever you might expose her to in the future. <br>' +
                '<br>',
            );
            if (s.girlroll2 === 1) {
              text(
                'Right now, she’s stretching her legs and hips by alternating between splits and sticking her ass out – in an unintentionally suggestive way.',
              );
            }
            text(' ');
            if (s.girlroll2 === 2) {
              text(
                "Right now, she's placed herself on the floor, where she’s stretching her back and legs into almost-agonizing positions. The exercise is invigorating, but ",
              );
              show(s.girlnames, '$girlnames');
              text(' pushing it really far and shakes from exertion when she relieves herself from each position.');
            }
            text(' ');
            if (s.girlroll2 === 3) {
              text('Right now, the girl’s dancing in front of your ');
              if (s.bedroom <= 1) {
                text('grimy');
              }
              text(' mirror, forming her body into suggestive poses that are surprisingly arousing to observe. ');
              s.cumbuild += 1;
            }
            text(' ');
            if (s.girlroll2 === 4) {
              if (s.girldo >= 7) {
                text('You’re satisfied to see that she’s currently practicing her oral skills by forcing ');
                if (s.owndildo >= 1) {
                  text('one of your training dildos deep down her throat for five seconds at a time');
                } else {
                  text(
                    'a wooden rod all the way to the back of her throat, over and over again, until she has completely numbed her gag reflexes',
                  );
                }
              } else {
                text(
                  'She’s currently focusing on her stamina by doing step-ups on a stool inside your kitchen. The girl is sweating heavily from exertion',
                );
              }
              text('. ');
            }
            text(' ');
          }
          text(' ');
          if (s.girlroll === 3) {
            text(' ');
            if (s.girldo >= 8) {
              show(s.girlnames, '$girlnames');
              text(' currently doing a meticulous cleaning session inside your bathroom');
              if (s.bathroom <= 1) {
                text(' – which is in dire need of a makeover');
              }
              text(
                '. When she notices your presence, the girl decides to show you her obedience by letting her tongue lick the lid of the toilet seat. ',
              );
              if (s.willpower <= 0) {
                text(
                  'If this wasn’t enough, she humiliates herself further by sticking her ass out, telling you that she’s ready for an anal session if you’d wish to abuse her in that way. ',
                );
              }
              s.sedpos = 19;
            }
            text('  ');
            if (s.girldo <= 7) {
              text(' ');
              show(s.girlnames, '$girlnames');
              text(
                ' doing another round of cleaning, but doesn’t put all her effort into one single room – instead, she walks around like a sparrow, overseeing your household for any missed spots or unwanted disarrangement. ',
              );
              s.sedpos = 0;
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.girlroll === 4) {
            if (s.foodm >= 1) {
              show(s.girlname, '$girlname');
              text(
                ' occupies herself with cooking and preparing your meal for the day. You hear the sound of a boiling coffee pot inside your ',
              );
              if (s.mch.kitchen.level <= 0) {
                text('dilapidated');
              }
              text(' kitchen, and smell the juiciness of a stew simmering on the stove. ');
              s.sedpos = 10;
            } else {
              show(s.girlname, '$girlname');
              text(' has rearranged the cooking utensils inside your ');
              if (s.mch.kitchen.level <= 0) {
                text('dilapidated');
              }
              text(' kitchen, and is currently scrubbing burnt food out from one of your old saucepans. ');
              s.sedpos = 111;
              text(' ');
            }
          }
          text(' ');
          if (s.girlroll === 5) {
            show(s.girlname, '$girlname');
            text(
              ' occupies herself outside in the yard, where she’s clearing weed from the stone wall surrounding your plot of land. ',
            );
            s.sedpos = 30;
            text(' ');
            if (s.weatherroll <= 2) {
              text(
                ' The bad weather isn’t stopping the girl. Despite the cold rain that streams down over her body, she exerts herself to her physical limits just to please you and get her chores done properly. ',
              );
            }
            text(' ');
            if (s.phase2spec2 === false) {
              html(
                '<br><br><b><em>Her good work has earned you a small amount of <strong>Influence!</strong></em></b> ',
              );
              s.credit += 2;
              s.phase2spec2 = true;
              text(' ');
            }
            text('  ');
          }
          text(' ');
        }
        text(' ');
        if (s.happiness <= 9) {
          text(' ');
          show(s.girlnames, '$girlnames');
          text(
            ' depression has caused her to fall into a restless nap, as she’s lying down on your sofa in the living room. Your slave is in a difficult mental state and really needs some help with her mood! ',
          );
          s.sedpos = 2;
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text('  ');
  }
  text(' ');
  if (s.girlphase === 3 && t.nono !== true && t.stopall !== true && t.garden !== true) {
    text(' ');
    s.sleeps = false;
    text(' ');
    if (s.girldo <= 0 && t.ariano !== 1) {
      text(' ');
      if (s.happiness >= 10 && t.ariano !== 1) {
        text(' The day has turned into night, and ');
        show(s.girlnames, '$girlnames');
        html(' given up all thoughts on even attempting to do anything fruitful today.  <br><br>');
        if (s.girlroll <= 2 && t.ariano !== 1) {
          text(' ');
          s.sedpos = 1;
          text(' ');
          if (s.defevent === undefined) {
            t.def = true;
            t.defscore = 1;
            s.defevent = 1;
          }
          text(' ');
          if (s.liveroom <= 3 && s.ownenter !== true) {
            text(
              'She’s currently lying in your couch in your living room, yawning and stretching her restless legs. The room is silent and filled with a dreary atmosphere that you can almost touch. You notice that there are several unfinished chores scattered around your household.',
            );
          }
          text(' ');
          if (s.ownenter === true) {
            text(
              'The girl is currently occupying your living room and tries to find something interesting on your expensive entertainment system, despite having several unfinished chores. ',
            );
            if (s.descroll === 1) {
              text(
                'Right now, she’s laughing at an old sitcom from Earth, starring a bar owner and his friends in a town called Boston.',
              );
            }
            text(' ');
            if (s.descroll === 2) {
              text(
                "Right now, she marvels at the beautiful panorama of the Raanic jungles – filmed by the Mastersphere's long-range sensors.",
              );
            }
            text(' ');
            if (s.descroll === 3) {
              text(
                'Right now, she’s chuckling at an old TV-show starring a group of people selling paper from an office. The setting is uniquely alien but there’s something familiar in the dynamics between the actors and the girl is obviously finding it amusing. ',
              );
            }
            text(' ');
            if (s.avIn_girldo === 5) {
              html('<br><br>');
              show(s.avIn_girlname, '$avIn_girlname');
              text(
                ' occasionally passes through the room, holding a broomstick or something else that tells you she’s doing her evening chores properly in contrast to her slave sister.  ',
              );
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.girlroll === 3 && t.ariano !== 1) {
          text(' ');
          if (s.liveroom <= 2 && s.ownenter === false) {
            text('She’s currently slacking in your armchair, fiddling with  ');
            if (s.descroll === 1) {
              text('some empty shells.');
            }
            text(' ');
            if (s.descroll === 2) {
              text('a pair of broken scissors.');
            }
            text(' ');
            if (s.descroll === 3) {
              text('an old shirt of hers that’s missing some buttons.');
            }
            text(' ');
            s.sedpos = 7;
            text(' ');
          }
          text(' ');
          if (s.ownenter === true) {
            text(
              "The girl's currently in the living room, indulging herself in some games on your entertainment system. ",
            );
            s.sedpos = 77;
            text(' ');
            if (s.descroll === 1) {
              text('Right now, she’s playing an old side-scroller classic from the end of the 20th century.');
            }
            text(' ');
            if (s.descroll === 2) {
              if (s.av_aca >= 40) {
                text("Right now, she's deep into a historic strategy game that’s completely mesmerized her.");
              } else {
                html(
                  "Right now, she's playing a popular puzzle game that has an official scoreboard accessible through <em>" +
                    'The Grid</em>. The girl ranks ',
                );
                if (s.av_int <= 49) {
                  text('below the top 500 players.');
                }
                if (s.av_int >= 50 && s.av_int <= 79) {
                  text('among the top 250 best players on Raana.');
                }
                if (s.av_int >= 80) {
                  text('among the top ten players on Raana!');
                }
              }
            }
            text(' ');
            if (s.descroll === 3) {
              text(
                'Right now, she’s playing an action game that involves jumping between buildings and shooting bad guys in a city called Los Angeles. The game is really old but a popular inheritance from Earth that every wealthy kid in Ikaanos enjoys today.',
              );
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.girlroll === 4) {
          text('She’s currently reading some magazines inside the guestroom. ');
          s.sedpos = 23;
        }
        text(' ');
        if (s.girlroll === 5) {
          text('Right now, she’s sitting by the window in the living room, looking out on the street outside. ');
          s.sedpos = 6;
        }
        text(' ');
      }
      text(' ');
      if (s.happiness <= 9) {
        text(' The brooding darkness outside has worsened ');
        show(s.girlnames, '$girlnames');
        text(
          ' agony. She’s currently occupying the couch in your living room but does nothing else than idling in her depression. ',
        );
        if (s.scarefactor >= 4) {
          html(
            '<br><br>' +
              ' The girl has experienced terrible abuse and needs some cheering up if you want to restore her happiness.',
          );
        }
        text(' ');
        s.sedpos = 2;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.girldo === 1) {
      text(' ');
      if (s.happiness >= 10) {
        text(' ');
        show(s.girlnames, '$girlnames');
        html(
          ' mostly idling, and has done little to assist with chores in your household during the evening.<br>' +
            '<br>',
        );
        if (s.girlroll === 1) {
          text('Right now, she’s lying casually in the couch, looking up at the ');
          if (s.liveroom === 1) {
            text('cobwebbed');
          }
          text(' ceiling in your living room. ');
          s.sedpos = 1;
        }
        text(' ');
        if (s.girlroll === 2) {
          text("Right now, she's stopped cleaning the living room table and sits casually in your armchair");
          if (s.descroll === 1) {
            text(' fiddling with an old scissors.');
          }
          if (s.descroll === 2) {
            text(', where she’s playing with some miniature figures.');
          }
          text(' ');
          if (s.descroll === 3) {
            text(' reading through an old magazine about fashion and culture.');
          }
          text(' ');
          s.sedpos = 7;
          text(' ');
        }
        text(' ');
        if (s.girlroll === 3) {
          text('Right now, she’s singing to herself inside the guestroom. ');
          s.sedpos = 23;
        }
        text(' ');
        if (s.girlroll === 4) {
          text('Right now, she’s killing time by sitting in the kitchen');
          if (s.avIn_girldo <= 2 && s.avIn_happiness >= 10 && s.avIn_avatarunc === false && s.avIn_busy === 0) {
            text(', talking to ');
            show(s.avIn_girlname, '$avIn_girlname');
            text(' about uninteresting topics.');
            s.avIn_girldo = 1;
          } else {
            text(' and drinking a glass of water.');
          }
          s.sedpos = 9;
          text(' ');
        }
        text(' ');
        if (s.girlroll === 5) {
          text(
            'She tried to sweep your hallway floor with a broomstick but did a sloppy job after becoming distracted by something that she found more interesting.  ',
          );
          if (s.descroll === 1) {
            text('Right now, she’s reading an old magazine in the guestroom. ');
            s.sedpos = 23;
          }
          text(' ');
          if (s.descroll === 2) {
            text('Right now, she’s trying to get a poster up on the wall inside the guestroom. ');
            s.sedpos = 24;
          }
          text(' ');
          if (s.descroll === 3) {
            text(
              'Right now, she’s sat herself down in front of the mirror inside the guestroom, where she’s brushing her hair and singing old melodies. ',
            );
            s.sedpos = 26;
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.happiness <= 9) {
        text(' ');
        show(s.girlnames, '$girlnames');
        text(
          ' despair envelops her both mentally and physically. She’s lying motionless inside the guestroom, clutched by severe depression. ',
        );
        s.sedpos = 25;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.girldo === 2) {
      text(' ');
      if (s.happiness >= 10) {
        text(' ');
        if (s.avIn_girldo <= 4 && s.avIn_happiness >= 10 && s.avIn_avatarunc === false && s.avIn_busy === 0) {
          text(' ');
          show(s.girlname, '$girlname');
          text(' and ');
          show(s.avIn_girlname, '$avIn_girlname');
          text(', both a bit tired, are relaxing together inside your guestroom. ');
          s.sedpos = 23;
          text(' ');
          if (s.girlroll === 1) {
            text('They’re currently laughing and talking about uninteresting subjects.');
          }
          text(' ');
          if (s.girlroll === 2) {
            text('They’re currently singing some songs together but have trouble keeping themselves from laughing.');
          }
          text(' ');
          if (s.girlroll === 3) {
            text('They’re currently discussing each other’s pasts and exchange valuable experiences.');
          }
          text(' ');
          if (s.girlroll === 4) {
            text("They’re currently drawing pictures together on some of your uncle's old notepapers.");
          }
          text(' ');
          if (s.girlroll === 5) {
            text(
              'They’re currently dancing and hopping around like two children, but quickly put on a more serious attitude as you enter the chamber.',
            );
          }
          text(' ');
          s.avIn_girldo = 2;
          text(' ');
        } else {
          text(' The darkness outside has made ');
          show(s.girlname, '$girlname');
          html(' a bit tired and she’s not engaged in anything fruitful at the moment.<br><br>');
          if (s.girlroll === 1) {
            text(
              'The girl currently lingers in your living room, moving back and forth the couch and the shelf containing old books and magazines. She seems a bit restless. ',
            );
            s.sedpos = 3;
          }
          text(' ');
          if (s.girlroll === 2) {
            text('She’s carrying out some minor chores in your ');
            if (s.mch.kitchen.level <= 0) {
              text('dilapidated');
            }
            text(' kitchen, but shows no real effort to do it properly. ');
            s.sedpos = 111;
          }
          text(' ');
          if (s.girlroll === 3) {
            text('Right now, she’s stuck in front of the mirror inside your bathroom. ');
            s.sedpos = 17;
          }
          text(' ');
          if (s.girlroll === 4) {
            text(
              'Right now, the girl occupies herself with drawing doodles and childish pictures on some old notepapers. She’s lying on her belly in the bed inside your guestroom. ',
            );
            s.sedpos = 23;
          }
          text(' ');
          if (s.girlroll === 5) {
            text("Right now, the girl occupies your bathroom where she's shaving her legs and ");
            if (s.shave === 2) {
              text('trimming her pubic hair');
            }
            if (s.shave === 1) {
              text('her pubic hair');
            }
            text('. ');
            if (s.willpower >= 30 && s.masterlove <= 39) {
              text(
                'She’s not very comfortable with you observing her doing intimate stuff, and the girl’s meaningful look implores you to leave her alone.',
              );
            } else {
              text('She continues her intimate care without any objections toward you observing her. ');
            }
            s.sedpos = 119;
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.happiness <= 9) {
        text(' Agony and despair completely envelop ');
        show(s.girlname, '$girlname');
        html(
          '. She’s currently lying cradled in a fetal position inside your guestroom, and shows no signs of leaving the bed any time soon.<br>' +
            '<br>',
        );
        s.sedpos = 25;
        if (s.girlroll <= 3) {
          if (s.foods >= 1) {
            text(
              'A couple of nutshells lie on the floor beneath her, indicating that she’s at least had something to eat today.',
            );
          } else {
            text('The starvation you’re subjugating her to has made the girl sweaty and pail from lack of nutrition.');
            t.noshowe = true;
            text(' ');
          }
        }
        text(' ');
        if (s.girlroll === 4) {
          text(
            'The glass of water on the bedtable is empty – indicating that she’s at least not completely catatonic. ',
          );
        }
        text(' ');
        if (s.girlroll === 5) {
          if (s.foods >= 1) {
            text(
              'A loaf of bread besides her on the bedtable is half eaten – indicating that she has at least put some food in her belly today.',
            );
          } else {
            text(
              "You’re also subjugating her to the awful act of starvation, as if her broken mental state wasn’t enough, and you observe how she's shivering from the lack of nutrition. ",
            );
            t.noshowe = true;
          }
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.girldo === 3) {
      text(' ');
      if (s.happiness >= 10) {
        text(' ');
        show(s.girlname, '$girlname');
        html(
          ' tries to do some after-dinner chores, but the fatigue brought on by the brooding darkness outside makes her efforts a bit lackadaisical.<br>' +
            '<br>',
        );
        if (s.girlroll <= 3) {
          if (s.foodm >= 1) {
            text(
              'She’s currently resting in the guestroom after having exhausted herself with doing the dishes and wiping the dinner table clean after tonight’s meal.',
            );
          } else {
            text(
              'She’s currently resting inside the guestroom after having done the last session of toilet cleaning for today.',
            );
          }
          s.sedpos = 23;
          text(' ');
        }
        text(' ');
        if (s.girlroll === 4) {
          text('She’s currently doing smaller tasks inside your ');
          if (s.liveroom <= 1) {
            text('crumbling');
          }
          text(' living room, but is mainly killing time by combining lollygagging with her duties. ');
          s.sedpos = 3;
          text(' ');
          if (s.girlroll2 === 1) {
            text(
              'Right now, the girl cleans the table from ingrained stains and wipes some dust of the ceiling lights.',
            );
          }
          text(' ');
          if (s.girlroll2 === 2) {
            text(' Right now, she’s straightening the pillows and brushing some dust of the backrest. ');
          }
          text(' ');
          if (s.girlroll2 === 3) {
            text('Right now, she’s trying to get an old stain of the carpet.');
          }
          text(' ');
          if (s.girlroll2 === 4) {
            text('Right now, she’s resting for a couple of minutes, ');
            s.sedpos = 4;
            text(' ');
            if (s.descroll === 1) {
              text('reading an old magazine about unimportant subjects.');
            }
            text(' ');
            if (s.descroll === 2) {
              text('while unpacking a boardgame she found in the old bookshelf.');
            }
            text(' ');
            if (s.descroll === 3) {
              text('reading an old book about uninteresting subjects.');
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.girlroll === 5) {
          text('She’s currently ');
          if (s.body <= 2) {
            text('wiggling her teenage butt around while');
          }
          text(' cleaning the hallway with a broomstick. ');
          s.sedpos = 20;
        }
        text(' ');
      }
      text(' ');
      if (s.happiness <= 9) {
        text(' ');
        show(s.girlname, '$girlname');
        text(
          ' is trying to get a project going but fails miserably, spending most of her time Either lying motionless or sitting on the couch in your living room, staring blankly into the wall. ',
        );
        s.sedpos = 2;
        text(' ');
        if (s.willpower <= 9) {
          t.ran = random(1, 5);
          html('<br><br>');
          el('strong', {}, () => {
            show(t.girlname, '_girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (t.ran === 1) {
              text('M… Master. How… may I serve you?');
            }
            text(' ');
            if (t.ran === 2) {
              text('My Lord. Y… You need your cock cleaned? (fake smile)');
            }
            text(' ');
            if (t.ran === 3) {
              text('(Incoherent mumblings)');
            }
            text(' ');
            if (t.ran === 4) {
              text('Master. How may I service you?');
            }
            text(' ');
            if (t.ran === 5) {
              text('Is… Is there anything you want me… to do?');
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
    if (s.girldo === 4) {
      text(' ');
      if (s.happiness >= 10) {
        text(' ');
        if (s.focus === 0) {
          show(s.girlname, '$girlname');
          html(
            ' doesn’t have a <em>study focus</em>' +
              ' yet, but despite this, she’s currently performing some random evening exercises, just to keep herself in shape and to better endure any future strains that might come her way. <br>' +
              '<br>',
          );
          if (s.girlroll === 1) {
            text('Right now, she’s combining pushups with sit-ups on the couch in the living room. ');
            s.sedpos = 40;
          }
          text(' ');
          if (s.girlroll === 2) {
            text('Right now, she’s doing sit-ups on the bed inside your guestroom. ');
            s.sedpos = 40;
          }
          text(' ');
          if (s.girlroll >= 3) {
            text('Right now, she’s stretching her legs and arms on the floor in your living room. ');
            s.sedpos = 40;
          }
          text(' ');
        }
        text(' ');
        if (s.focus === 1) {
          text(' ');
          show(s.girlname, '$girlname');
          html(' performs some evening exercises – aiming to improve her combat prowess. <br><br>');
          if (s.girlroll === 1) {
            text(
              "Right now, the girl studies a broken rifle that’s scattered in over 50 pieces on a blanket in your living room. She hopes to increase her understanding of ranged combat by learning the weapon's composition. ",
            );
            s.sedpos = 1;
            text(' ');
            if (s.phase3spec1 === false && s.descroll === 1) {
              html('<br><br>And ');
              show(s.girlname, '$girlname');
              html(' succeeds – increasing her skill in <b>Ranged combat</b> by one point! ');
              s.phase3spec1 = true;
              s.av_ranged += 1;
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.girlroll === 2) {
            text(
              'She’s currently doing some air-boxing in your living room. Her loud shouts are a bit arousing, and you enjoy watching her trimmed body exert itself. ',
            );
            s.sedpos = 40;
            text(' ');
            if (s.phase3spec1 === false && s.descroll === 1) {
              html('<br><br>');
              show(s.girlname, '$girlname');
              html(' succeeds in increasing her <strong>Melee combat skill</strong> by one point! ');
              s.phase3spec1 = true;
              s.av_melee += 1;
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.girlroll === 3) {
            text(
              'She’s currently doing long bouts of pushups in your living room, increasing the amount for each new series until her body almost collapses. ',
            );
            s.sedpos = 40;
            text(' ');
            if (s.phase3spec1 === false && s.descroll === 1 && s.av_dex <= 119) {
              html('<br><br>');
              show(s.girlnames, '$girlnames');
              html(' <strong>DEXTERITY (+1)</strong> has increased! ');
              s.phase3spec1 = true;
              s.av_dex += 1;
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.girlroll === 4) {
            text('She’s currently lifting improvised weights in your guestroom. ');
            s.sedpos = 40;
          }
          text(' ');
          if (s.girlroll === 5) {
            text(
              'She’s currently "running on the spot" in your bedroom, hoping that the exertion will improve her speed and agility. ',
            );
            s.sedpos = 40;
          }
          text(' ');
        }
        text(' ');
        if (s.focus === 2) {
          text(' ');
          show(s.girlname, '$girlname');
          html(' is doing some evening studies right now, focusing mainly on history and geography. <br><br>');
          if (s.girlroll <= 3) {
            text('She’s currently sitting at the small desk inside your guestroom, bent over a book  ');
            s.sedpos = 26;
            text(' ');
            if (s.girlroll2 === 1) {
              text("that details Raana's short but violent human history. ");
            }
            text(' ');
            if (s.girlroll2 === 2) {
              text('that’s about history and geo-politics in the aftermath of WW3. ');
              if (s.phase3spec1 === false && s.descroll === 1) {
                html('<br><br>Today proved fruitful as ');
                show(s.girlnames, '$girlnames');
                html(' studies increase her <strong>Academic skill</strong> by one point! ');
                s.phase3spec1 = true;
                s.av_aca += 1;
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.girlroll2 === 3) {
              text(
                'that’s about Irendorian politics – especially about The Border Wars and the current trade deals between Ikaanos and The Kingdom of David.',
              );
            }
            text(' ');
            if (s.girlroll2 === 4) {
              text('that’s about medieval history in late 14th century Europe.');
            }
            text(' ');
          }
          text(' ');
          if (s.girlroll === 4) {
            html(
              'She’s currently sitting in your armchair in the living room, reading a book about terraforming and what humanity knows about <em>' +
                'The Gate builders</em>. ',
            );
            s.sedpos = 7;
            text(' ');
            if (s.phase3spec1 === false && s.descroll === 1) {
              html('<br><br>');
              show(s.girlnames, '$girlnames');
              html(' <strong>Science skill</strong> increases by one point! ');
              s.phase3spec1 = true;
              s.av_tech += 1;
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.girlroll >= 5) {
            text(
              'She’s currently resting in your couch after reading a long and tiresome book about an academic subject she’s not particularly interested in. ',
            );
            s.sedpos = 1;
            text(' ');
            if (s.phase3spec1 === false && s.descroll === 1) {
              html('<br><br>Despite this, ');
              show(s.girlnames, '$girlnames');
              html(' <strong>Academic skill</strong> increases by one point! ');
              s.phase3spec1 = true;
              s.av_aca += 1;
              text(' ');
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.happiness <= 9) {
        text(' ');
        show(s.girlname, '$girlname');
        text(
          ' is severely depressed! She’s currently occupying a bed inside the guestroom, but shows no signs of getting up anytime soon as the girl’s mental state seems to have broken her will to live.  ',
        );
        s.sedpos = 25;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.girldo === 5) {
      text(' ');
      if (s.happiness >= 10) {
        text(' Despite a tiresome day filled with chores and corporal duties, ');
        show(s.girlname, '$girlname');
        html(' still goes about doing some last-minute tasks around your house.<br><br>');
        if (s.girlroll === 1) {
          text('She’s currently occupied with wiping the floor and cleaning the surfaces inside your ');
          if (s.mch.kitchen.level <= 0) {
            text('dilapidated');
          }
          text(' kitchen, after tonight’s dinner. ');
          s.sedpos = 111;
        }
        text(' ');
        if (s.girlroll === 2) {
          text(' ');
          if (s.phase3spec2 === false) {
            text(' ');
            s.sedpos = 30;
            text(' ');
            s.phase3spec2 = true;
            text(' ');
            if (s.weatherroll <= 3) {
              text(
                'She’s currently taking the trash out, but has to run through the yard because of the heavy rainfall.',
              );
            }
            text(' ');
            if (s.weatherroll === 4 || s.weatherroll === 5) {
              text(
                'She’s currently taking the trash out, but hurries through the yard as the nightly shadows seem to almost come alive around her. ',
              );
            }
            text(' ');
            if (s.weatherroll >= 6) {
              text(
                'She’s currently taking the trash out but stops in the middle of your yard to marvel at the clear night sky, whose stars shine like a million diamonds.',
              );
            }
            text(' ');
          } else {
            text(
              ' She’s currently kneeling in the hallway, cleaning shoes, wiping the floor from dirt, and brushing the carpet free from dust. ',
            );
            s.sedpos = 21;
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.girlroll === 3) {
          text(
            'She’s currently preparing your bedroom by changing bedsheets, airing the mattresses, and fluffing the pillows. ',
          );
          s.sedpos = 13;
        }
        text(' ');
        if (s.girlroll === 4) {
          text('She’s currently making your bathroom ');
          if (s.bathroom === 1) {
            text('as spotless as it can get');
          } else {
            text('spotless clean');
          }
          text(', by scrubbing the inside of the toilet, washing the sink and lightning some aromatic incense. ');
          s.sedpos = 16;
          text(' ');
        }
        text(' ');
        if (s.girlroll === 5) {
          if (
            s.masterlove >= 40 ||
            s.willpower <= 9 ||
            setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) >= 40
          ) {
            text(
              'However, she’s recently finished her last work for tonight and is now following you around the house, indicating that she’s ready to perform her sexual responsibility if you’d crave for it. ',
            );
          } else {
            text('She’s currently using her last energy to clean the hallway one more time before bedtime.');
          }
          s.endevent = 1;
          s.sedpos = 0;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.happiness <= 9) {
        text(' ');
        show(s.girlname, '$girlname');
        text(
          ' is too depressed to even start any of her evening chores. She’s currently lying motionless inside your bedroom, and you notice how she hasn’t moved for the past hour. ',
        );
        s.sedpos = 15;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.girldo >= 6) {
      text(' ');
      if (s.happiness >= 10) {
        text(' ');
        if (s.sleep === 1 || s.sleep === 3) {
          show(s.girlname, '$girlname');
          text(
            ' has made herself ready for whatever you have in store for tonight, and currently awaits you inside your bedroom. ',
          );
          s.sedpos = 14;
          text(' ');
          if (s.bedroom === 1) {
            text(
              'The squalor and filth surround her like a brownish modernistic painting – with the girl shining like a gem in the middle of chaotic pencil strokes. ',
            );
          }
          text(' ');
          if (s.bedroom === 2) {
            text(
              'The surrounding luxury lifts the eroticism of the scene even further and creates a pleasing atmosphere around the girl and her bodily offering.',
            );
          }
          text(' ');
          if (s.bedroom === 3) {
            text(
              'The surrounding opulence creates a dreamy atmosphere, and the girl is a perfect addition to the scene.',
            );
          }
          html('<br><br>');
          if (s.girlroll === 1) {
            text('She’s currently lying outstretched in the bed, with her hands wrapped around the bedposts.');
          }
          text(' ');
          if (s.girlroll === 2) {
            text('She’s currently kneeling in a submissive posture on your bed and teases you with beckoning eyes.');
          }
          text(' ');
          if (s.girlroll === 3) {
            text('She’s currently lying face down in your bed while wringing her body and ass in a suggestive way.');
          }
          text(' ');
          if (s.girlroll === 4) {
            text(
              'She’s currently positioned herself on her side, locked in a suggestive posture where she teases you by showing some, but not the entirety, of her feminine crevasses.',
            );
          }
          text(' ');
          if (s.girlroll === 5) {
            text(
              'She’s currently sitting on your bed with her arms wrapped around her legs – a position that makes her look both tiny and innocent, almost like a preteen girl.',
            );
          }
          text(' ');
        }
        text(' ');
        if (s.sleep !== 1 && s.sleep !== 3) {
          text(' ');
          show(s.girlname, '$girlname');
          html(
            ' is lying on the bed inside one of your rooms, waiting for whatever you have in store for her tonight.<br>' +
              '<br>',
          );
          s.sedpos = 23;
          if (s.girlroll === 1) {
            text("She's currently brushing her long hair and putting it up in a ponytail.");
          }
          text(' ');
          if (s.girlroll === 2) {
            text('She has currently positioned herself suggestively and looks at you with obedient eyes.');
          }
          text(' ');
          if (s.girlroll === 3) {
            if (s.masterlove <= 9 || s.scarefactor >= 4) {
              text(
                'She seems a bit nervous and restless, obviously afraid that her master is in a sadistic mood this evening, but she’s too afraid to show you any resignation or objection.',
              );
            } else {
              text('She’s currently doing her fingernails and toenails.');
            }
            text(' ');
          }
          text(' ');
          if (s.girlroll === 4) {
            text('She’s currently reading an old magazine about household chores and room maintenance.');
          }
          text(' ');
          if (s.girlroll === 5) {
            text('She’s currently applying some drops of perfumed oils on her ');
            if (s.body <= 2) {
              text('petite');
            }
            text(' body.');
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.happiness <= 9) {
        text(' After a long day of agony, ');
        show(s.girlname, '$girlname');
        text(
          ' has resigned to the bed inside your guestroom and tucked herself in a soft quilt. She’s staring blankly into the wall, clenched in a state of severe depression.  ',
        );
        s.sedpos = 25;
        text(' ');
      }
      text(' ');
    }
    text(' ');
  }
  text('  ');
  if (s.girlid === 11 && s.quest_aria >= 5 && s.quest_aria <= 6) {
    html(
      " Aria takes the initiative to speak out before you're able to say your first word: <br><br><strong>" +
        'Aria:</strong> <em>' +
        "Hey, thanks for helping me saving my friends. I appreciate it. I owe you one, big time. As promised, I'll now be your maid, sweep your floors and dress up like the obedient slave people expect you'll turn me into. <br>" +
        "<br> I'll make you happy. I'll fulfill my pledge to you. Until it's time for me to go.  </em><br>" +
        '<br>',
    );
    include('Journal');
    text(' ');
    if (s.quest_aria === 5) {
      s.quest_aria = 7;
    }
    text(' ');
    if (s.quest_aria === 6) {
      s.quest_aria = 8;
    }
    text(' ');
    t.ariaanswer = true;
    text(' ');
  }
  text(' ');
  if (s.ariaq === 1) {
    html(
      ' <strong>You:</strong> <em>' +
        "I'm happy to help! And I'm grateful that you honor your pledge as well – your pledge to serve me and help me build my reputation. To become a part of my household. For now. I hope this deal will greatly benefit both of us in the end.</em>" +
        '<br><br><strong>Aria:</strong> <em>' +
        "I won't disappoint you. You should know, however, that I have a greater cause than just running around enjoying myself, okay? I wanna make that really clear. <br>" +
        '<br> Okay, I still have some work to do on that armor. Catch you later. </em><br><br>' +
        " Aria's <strong>Happiness (+3)</strong> and <strong>Affection (+3)</strong>" +
        ' toward you have increased! ',
    );
    delete s.ariaq;
    text(' ');
    s.happiness += 3;
    text(' ');
    s.masterlove += 3;
    text(' ');
  }
  text(' ');
  if (s.ariaq === 2) {
    html(
      ' <strong>You:</strong> <em>' +
        "Hey, don’t go around building any expectations now, okay? Remember that you're still my slave and that I can do whatever I want with you. And I expect a lot from young Miss Bianchi now that I've helped you restart this fucking rebellion. Understood?</em>" +
        '<br><br><strong>Aria:</strong> <em>' +
        "Hey, calm down, okay? Moons… I get that I'm your… prisoner. Your slave. But this agreement we have stands on the fact that we both show some damn respect, okay? You don’t wanna mess with me… <br>" +
        '<br>' +
        " Anyway. I guess we have to prove ourselves – to each other. I'll make sure to honor our agreement. As long as you don’t start going all whipmaster on my ass. <br>" +
        "<br> Alright. I have some stuff to take care of. See you later.  </em><br><br> Aria's <strong>" +
        "Affection (-2)</strong> toward you has decreased!<br> Aria's <strong>Fear (+2)</strong>" +
        ' has increased! ',
    );
    delete s.ariaq;
    text(' ');
    s.masterlove -= 2;
    text(' ');
    s.afraid += 2;
    text(' ');
  }
  text(' ');
  if (s.scarefactor >= 2 && s.masterlove >= 20) {
    html("<br><br> There's a lingering tenseness between you and ");
    show(s.girlname, '$girlname');
    text(' - she’s uneasy and not very talkative right now. ');
  }
  text(' ');
  if (s.masterlove <= 19 && s.masterlove >= 10 && s.willpower >= 5) {
    html('<br><br> You know that she’s not particularly fond of her ');
    if (s.daysa <= 9) {
      text('new');
    }
    text(' ');
    show(t.callyou, '_callyou');
    text(' – your rigid relationship makes ');
    show(s.girlname, '$girlname');
    text(" uneasy and tense whenever you're close to her.");
  }
  text(' ');
  if (s.masterlove <= 9 && s.willpower >= 5) {
    text(' ');
    if (t.capran === undefined) {
      html('<br><br>');
      show(s.girlname, '$girlname');
      text(
        " falls silent in your presence, avoiding eye contact whenever possible. It's obvious that she despises you. ",
      );
      if (s.afraid >= 30) {
        html(
          '<br><br>' +
            " She barely dares to express her resentment, however, since the girl's hatred is overshadowed by an overwhelming fear of you and your actions. ",
        );
      } else if (s.afraid >= 10) {
        html(
          '<br><br>' +
            ' She is, however, also considerably frightened, seemingly reluctant to challenge your authority or openly express her feelings. ',
        );
      } else if (s.afraid >= 6) {
        html(
          '<br><br>' +
            " There's a hint of fear behind her hostile demeanor, however. Despite her personal feelings toward you, she maintains a certain degree of respect for your authority. ",
        );
      }
      text(' ');
    }
    text(' ');
    if (s.girlid === 42 && s.saying === undefined) {
      html('<br><br>');
      t.ran = random(1, 5);
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.ran === 1) {
          text(' ');
          if (s.npc.av1.bondage >= 1) {
            text("You better release my sister right away or you'll be sorry!");
          } else {
            text("Oh, it's Mr. Nice guy.");
          }
          text(' ');
        }
        text(' ');
        if (t.ran === 2) {
          text('What do you want?');
        }
        text(' ');
        if (t.ran === 3) {
          if (s.npc.av1.bondage >= 1) {
            text("I don’t like you and I don’t like what you're doing to my sister. ");
            if (s.willpower >= 15) {
              text("You're gonna regret this.");
            }
          } else {
            text('(Angry mumblings)');
          }
          text(' ');
        }
        text(' ');
        if (t.ran === 4) {
          text('What is it? ');
          if (s.npc.av1.state >= 1 && s.npc.av1.masterlove <= 9 && s.willpower >= 10) {
            text("You better start treating my sister better or you'll be sorry.");
          }
        }
        text(' ');
        if (t.ran === 5) {
          text('Yeah?');
        }
        text(' ');
      });
      text(' ');
      s.saying = true;
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.afraid >= 3 && s.afraid <= 7 && s.masterlove >= 10 && s.scarefactor <= 1) {
    html('<br><br> Your recent talks with ');
    show(s.girlname, '$girlname');
    text(" have left a tenseness of fear in her body posture. It's obvious that she's afraid of you.  ");
  }
  text(' ');
  if (s.afraid >= 8 && s.masterlove >= 10 && s.scarefactor <= 1) {
    html('<br><br>');
    show(s.girlname, '$girlname');
    text(
      " is noticeably afraid of her Master, causing a tenseness that you can almost touch. There's no question that your attempts at scaring her into submission have had at least some effect. ",
    );
  }
  text(' ');
  if (s.foods <= 0 && s.hunger <= 5 && t.noshowe !== true) {
    html('<br><br>');
    el('b', {}, () => {
      el('em', {}, () => {
        show(s.girlnames, '$girlnames');
        text(' very hungry and shows an overwhelming exhaustiveness due to the lack of nutrients. ');
      });
    });
    text('  ');
  }
  text(' ');
  if (s.hunger >= 6 && s.health >= 16) {
    text(' ');
    if (s.pussywear >= 50 || s.analwear >= 50) {
      html('<br><br>');
      show(s.girlname, '$girlname');
      text(" has a noticeable stiffness in her body posture, like she's in pain. ");
      if (s.pussywear >= 50) {
        html('<br><br><strong>Vaginal wear effect (-15)!</strong>');
      }
      text(' ');
      if (s.analwear >= 50) {
        html('<br>');
        if (s.pussywear <= 49) {
          html('<br>');
        }
        html('<strong>Anal wear effect (-15)!</strong>');
      }
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.nightblock >= 1) {
    html('<br><br>');
    if (s.nightblock === 1) {
      text(' ');
      if (s.analxp <= 9) {
        text(' ');
        if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39) {
          text('Despite its smallness, the butt plug lodged inside ');
          show(s.girlnames, '$girlnames');
          text(
            " ass does seem to occupy her entire world right now. She's noticeably uncomfortable, churning from side to side, moaning out loudly when she's forced to walk the stairs or do something that requires her dexterity.",
          );
        } else {
          text("Even if she's unbelievably tight, ");
          show(s.girlname, '$girlname');
          text(" seems to appreciate the small plug that's currently lodged inside her ass.");
        }
        text(' ');
      }
      text(' ');
      if (s.analxp >= 10 && s.analxp <= 29) {
        text(' ');
        if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39) {
          show(s.girlname, '$girlname');
          text(
            ' is also somewhat uncomfortable about having to walk around with a butt plug, despite its relatively small size.',
          );
        }
        text(' ');
      }
      text(' ');
      if (s.analxp >= 30 && s.analxp <= 69) {
        text(' ');
        show(s.girlname, '$girlname');
        text(" doesn’t seem to mind the butt plug she's currently wearing. ");
        if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) >= 40) {
          text(
            "In fact, you catch her touching the thing from time to time, obviously aroused about having to walk around with her ass impaled by one of her Master's toys.",
          );
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.nightblock === 2) {
      text(' ');
      if (s.analxp <= 9) {
        text(' ');
        if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39) {
          show(s.girlname, '$girlname');
          text(" looks severely impaired by the large butt plug she's currently forced to wear. ");
        } else {
          text('Despite showing signs of discomfort, ');
          show(s.girlname, '$girlname');
          text(' is obviously aroused by having to walk around with a large butt plug lodged up her ass.');
        }
        text(' ');
      }
      text(' ');
      if (s.analxp >= 10 && s.analxp <= 29) {
        text(' ');
        if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39) {
          text('The large butt plug lodged up ');
          show(s.girlnames, '$girlnames');
          text(
            " ass severely affects her ability to accomplish anything serious today. She's obviously uncomfortable, either moaning or limping as the thing churns from side to side inside her.",
          );
        } else {
          text('Despite her inexperience with anal sex, ');
          show(s.girlname, '$girlname');
          text(' does look somewhat aroused by having to walk around with a large butt plug lodged up her ass.');
        }
        text(' ');
      }
      text(' ');
      if (s.analxp >= 30 && s.analxp <= 69) {
        text(' ');
        if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39) {
          text('While showing obvious signs of discomfort from having a large butt plug lodged up her ass, ');
          show(s.girlname, '$girlname');
          text(' tries her best to have a normal day.');
        } else {
          text('Despite a slight impairment in her ability to accomplish something serious today, ');
          show(s.girlname, '$girlname');
          text(' seems genuinely aroused about having a large butt plug lodged in her ass.');
        }
        text(' ');
      }
      text(' ');
      if (s.analxp >= 70) {
        text(' ');
        show(s.girlname, '$girlname');
        text(" doesn’t seem to mind the large butt plug that's currently lodged inside her ass. ");
      }
      text(' ');
    }
    text(' ');
    if (s.nightblock === 3) {
      text(' ');
      if (s.analxp >= 10 && s.analxp <= 29) {
        text(' ');
        if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39) {
          show(s.girlname, '$girlname');
          text(" is severely impaired by the huge butt plug that's occupying a large part of her intestines. ");
        } else {
          text('The huge butt plug occupying ');
          show(s.girlnames, '$girlnames');
          text(' ass severely impairs her ability to work. She does look somewhat excited, however.');
        }
        text(' ');
      }
      text(' ');
      if (s.analxp >= 30 && s.analxp <= 89) {
        text(' ');
        if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39) {
          show(s.girlname, '$girlname');
          text(
            " halters around, obviously affected by the huge butt plug that's currently lodged inside her poor asshole. ",
          );
        } else {
          text('Even if you notice how ');
          show(s.girlname, '$girlname');
          text(
            " shivers from arousal, she's also severely impaired by the massive butt plug that's currently occupying her ass. ",
          );
        }
        text(' ');
      }
      text(' ');
      if (s.analxp >= 90) {
        text(' ');
        if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39) {
          text(
            "While showing very little excitement, she doesn’t seem to be severely impaired by the huge butt plug that's currently lodged inside her ass.",
          );
        } else {
          text('The massive butt plug inside ');
          show(s.girlnames, '$girlnames');
          text(
            ' ass does however obstruct her from accomplishing anything seriously right now, mostly because of the obvious excitement of having to carry the thing around. ',
          );
          if (s.arousal <= 4) {
            s.arousal += 1;
          }
        }
        text(' ');
      }
      text(' ');
    }
    text('  ');
  }
  text('  ');
  if (t.npc.belted >= 2) {
    html('<br><br>');
    if (setup.raanaEffectiveCorruptionV16109(t.npc, t.npc.likesadist) <= 39) {
      text(' ');
      show(t.girlname, '_girlname');
      text(
        " seems negatively affected by the dildo belt she's currently wearing, which hampers her diligence to a noticeable degree. ",
      );
    } else if (setup.raanaEffectiveCorruptionV16109(t.npc, t.npc.likesadist) <= 69) {
      text(' ');
      show(t.girlname, '_girlname');
      text(
        " seems indifferent to the dildo belt she's currently wearing, although it doesn't seem to excite her in any noticeable way. ",
      );
    } else {
      text(' ');
      show(t.girlname, '_girlname');
      text(
        " doesn't seem to mind the dildo belt she's currently forced to wear. In fact, she looks almost excited by having two large rods penetrating her as she's going about her daily chores. ",
      );
    }
    text(' ');
  }
  text('  ');
  if (s.health <= 15) {
    html('<br><br>');
    el('b', {}, () => {
      el('em', {}, () => {
        show(s.girlnames, '$girlnames');
        html(' <strong>HEALTH</strong> is low! ');
        if (t.sex === 0) {
          text('The girl');
        } else {
          text('He');
        }
        text(' remains conscious but ');
        if (t.sex === 0) {
          text('her');
        } else {
          text('his');
        }
        text(' current physical state will impair ');
        if (t.sex === 0) {
          text('her');
        } else {
          text('his');
        }
        text(' aptitude and alertness throughout the day. ');
      });
    });
    text(' ');
  }
  text(' ');
  if (s.girlid === 42 || s.girlid === 1) {
    text(' ');
    for (t.valc of values(s.npc)) {
      text(' ');
      if (t.valc.girlid === 214 && t.valc.state >= 1 && t.valc.traitrela === 0) {
        text(' ');
        if (t.valc.masterlove >= 75 || t.valc.status === 10) {
          text(' ');
          t.vallove = true;
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (t.vallove === true && s.health >= 16 && s.avarunc !== true && s.bondage <= 0) {
      text(' ');
      if (s.girlid === 1 && s.lovemom === undefined) {
        html('<br><br><strong>Lovisa:</strong> ');
        el('em', {}, () => {
          text(
            "Oh. By the way… What's up with mom? I guess… I guess she's chosen you instead? I never thought this would happen. She used to love dad so much. ",
          );
          if (s.masterlove >= 75) {
            text("I… I can't blame her, though. You're fantastic (smile). Still, it's a bit of a shock.");
          }
        });
        html("<br><br> Lovisa's <strong>WILLPOWER (-2)</strong> has decreased! ");
        s.lovemom = true;
        text(' ');
        s.willpower -= 2;
        text(' ');
      }
      text(' ');
      if (s.girlid === 42 && s.torimom === undefined) {
        html('<br><br><strong>Tori:</strong> ');
        el('em', {}, () => {
          if (s.masterlove >= 75) {
            text(
              "Okay, so mother's chosen you. I know why. You're kinda irresistible (laughter). But it's NOT okay. I was hoping we could leave my family out of this. Dad's so sad right now.",
            );
          } else {
            text(
              "Hey. I just heard from my mother. Seems like you're the new guy in her life. What's up with that? I said I didn't want",
            );
            if (s.willpower <= 4) {
              text('… Oh, sorry, where are my manners, ');
              show(s.callname, '$callname');
              text(". You're our new Lord and can do what you want (long silence).");
            } else {
              text(' you to mess with my family! Fuck…');
            }
          }
        });
        html("<br><br> Tori's <strong>Affection (-5)</strong> toward you has decreased! ");
        s.masterlove -= 5;
        text(' ');
        s.scarefactor += 1;
        text(' ');
        s.torimom = true;
        text(' ');
      }
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.dayblock === 999 && s.daysa >= 2) {
    html('<br><br>');
    el('em', {}, () => {
      el('strong', {}, () => {
        text(' ');
        if (s.girldo >= 5 && s.happiness >= 10 && t.nono !== true && t.special !== true) {
          text(' Despite ');
          if (t.sex === 0) {
            text('her');
          } else {
            text('his');
          }
          text(' apparent eagerness to tend to ');
          if (t.sex === 0) {
            text('her');
          } else {
            text('his');
          }
          text(' ');
          show(t.callyou, '_callyou');
          text("'s household, ");
          show(s.girlname, '$girlname');
          text(' has ');
          if (t.sex === 0) {
            text('her');
          } else {
            text('his');
          }
          text(' gear packed and ready for whenever you decide to head out. ');
        } else {
          text(' ');
          show(s.girlname, '$girlname');
          text(' has ');
          if (t.sex === 0) {
            text('her');
          } else {
            text('his');
          }
          html(' gear nearby, ready to follow you outside within a short notice. <strong><em> </em></strong>');
        }
        text(' ');
      });
    });
  }
}
