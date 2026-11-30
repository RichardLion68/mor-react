// Migrated from Twine passage "GenDoEngine" (tags: nobr).
import { action, either, el, html, include, popup, random, s, setup, show, t, text } from '../../api';
import { addmins } from '../../widgets';

export const meta = { name: 'GenDoEngine', tags: ['nobr'] };

export default function p_GenDoEngine() {
  if (t.genevent === 1) {
    text(" Despite the girl's unfamiliarity with her new home, you catch ");
    show(t.girlname, '_girlname');
    html(
      " inside your living room, comfortably slumped over a deck of tarot cards that she's brought from her old dorm room at The Academy. <br>" +
        '<br>',
    );
    el('strong', {}, () => {
      show(t.girlname, '_girlname');
      text(':');
    });
    html(
      ' <em>(Faint mumblings) The chalice... The tower... Knight of swords...  Hmm... Dire times.<br><br>' +
        " Oh, sorry, Sir. I was just trying to interpret what the angels want from me now that my life has turned toward a new direction. These cards were my grandmother's. … Anyway. How may I be of service? You want me to tutor at The Academy? I can do… maidly duties as well. Anything, really!</em>" +
        ' ',
    );
  }
  text('  ');
  if (t.genevent === 2) {
    text(' ');
    t.rans = random(1, 4);
    text(' ');
    t.rans2 = random(1, 4);
    text(' ');
    if (t.rans === 1) {
      text(' ');
      show(t.girlname, '_girlname');
      text(' is looking around nervously for a way out.  It seems ');
      if (t.sex === 0) {
        text('she');
      } else {
        text('he');
      }
      text(' has something to hide… ');
    }
    text(' ');
    if (t.rans === 2) {
      text(' You catch ');
      show(t.girlname, '_girlname');
      text(' in the hallway, where ');
      if (t.sex === 0) {
        text('she');
      } else {
        text('he');
      }
      text("'s investigating the locks of the front entrance. It's obvious that your ");
      show(t.callit, '_callit');
      text(' is looking for a way out. ');
    }
    text(' ');
    if (t.rans >= 3) {
      text(' ');
      show(t.girlname, '_girlname');
      text(
        " is looking for the quickest way out – investigating locks, windows and the layout of your household. It's obvious that ",
      );
      if (t.sex === 0) {
        text('she');
      } else {
        text('he');
      }
      text("'s in some sort of serious predicament. ");
    }
    html('<br><br>');
    el('strong', {}, () => {
      show(t.girlname, '_girlname');
      text(':');
    });
    text(' ');
    el('em', {}, () => {
      text(' ');
      if (t.sex === 0) {
        text(' ');
        if (t.rans2 === 1) {
          text('Just let me out, okay?');
        }
        text(' ');
        if (t.rans2 === 2) {
          text('Please, Sir, I need to… I just have to leave. Okay? Unlock the doors.');
        }
        text(' ');
        if (t.rans2 === 3) {
          text(
            "I got trouble written all over my ass. You're better off just letting me go, okay? I need to… Nevermind. Just open the door!",
          );
        }
        text(' ');
        if (t.rans2 === 4) {
          text('Hey, I have someplace I need to… (Sigh) Just open the fucking door, okay?');
        }
        text(' ');
      } else {
        text(' ');
        if (t.rans2 === 1) {
          text('Just let me out, okay?');
        }
        text(' ');
        if (t.rans2 === 2) {
          text("Hey, brother. I'm more trouble than I'm worth. Let me out. You're gonna regret keeping me around.");
        }
        text(' ');
        if (t.rans2 === 3) {
          text("I fucking need to go, okay. I have… Nevermind. Open the door. You'll be sorry if you keep me around.");
        }
        text(' ');
        if (t.rans2 === 4) {
          text(
            "Listen – I need to get the fuck out of here. Okay? You're gonna regret keeping me around. I'm trouble. ",
          );
        }
        text(' ');
      }
      text(' ');
    });
    html(
      '<br><br><div class="blink_me"> <strong>' +
        'Special interaction option unlocked ("Interrogation")!</strong> </div>',
    );
  }
  text(' ');
  if (t.genevent === 3) {
    html(
      " You catch Aisha in your living room, looking out through one of the windows, with tears streaming down her face. She's obviously heard the news about her father's failed coup attempt. <br>" +
        '<br><strong>Aisha:</strong> ',
    );
    el('em', {}, () => {
      text(
        "I… I know he's at peace now. Dad always got himself too involved. He was a dreamer not meant for this world. I also guess this puts things between us in a different perspective. Please, please don't turn me in or use me to get a leverage. I beg you, ",
      );
      if (t.npc.status === 10) {
        text('husband');
      } else {
        text('Sir');
      }
      text('! I know my place. Okay?');
    });
    html(
      "<br><br> Aisha's <strong>WILLPOWER (-3)</strong> and <strong>Respect (+3)</strong>" +
        ' toward you have been modified! ',
    );
    t.npc.willpower -= 3;
    t.npc.respect += 3;
    text(' ');
    s.willpower -= 3;
    s.respect += 3;
    text(' ');
  }
  text(' ');
  if (t.genevent === 4) {
    text(' ');
    if (s.rachpos === 0) {
      text(' ');
      s.quest_rach = 0;
      text(' You catch ');
      show(t.girlname, '_girlname');
      text(
        " in her designated sleeping chamber, where she's currently busy redecorating. The girl has just put up a worn poster of ",
      );
      action('Leslie Winnipeg', () => {
        s.tutorial = 289;
        popup('QuestTexts');
      });
      text(' over ');
      if (t.npc.sleep === 1 || t.npc.sleep === 3) {
        text('your');
      } else {
        text('her');
      }
      html(' bed, eyeing it with pride. <br><br>');
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text('I hope this is okay? Lessie is my idol. I wanna become just like her one day. ');
        if (t.npc.sleep === 3) {
          text("If I'm going to be sleeping on the floor, at least I want something pretty to look at.");
        }
      });
      text(' ');
    }
    text(' ');
    if (s.rachpos === 1) {
      html(
        ' <strong>You:</strong> <em>' +
          'Yeah, I don’t mind. Good luck! I actually see great potential in you.</em><br><br>',
      );
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      html(' <em>Well, oh. Thank you (smile).</em><br><br>');
      show(t.girlname, '_girlname');
      html(
        "'s <strong>CHARISMA (+2)</strong>, <strong>WILLPOWER (+3)</strong> and <strong>" +
          'Affection (+1)</strong> toward you have increased! ',
      );
      s.masterlove += 1;
      text(' ');
      t.npc.masterlove += 1;
      text(' ');
      s.charisma += 2;
      text(' ');
      t.npc.charisma += 2;
      text(' ');
      s.willpower += 3;
      text(' ');
      t.npc.willpower += 3;
      text(' ');
      s.missiontake = true;
      text(' ');
      s.quest_rach = 2;
      text(' ');
      delete s.rachpos;
      text(' ');
    }
    text(' ');
    if (s.rachpos === 2) {
      html(
        ' <strong>You:</strong> <em>' +
          "Take that down. You're an indentured servant, not a pop-star. Consider this a warning! Don’t let me catch you decorating my house with this trash again. Understood?</em>" +
          '<br><br>',
      );
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text('Alright... ');
        if (t.willpower >= 30) {
          text('Fuck you too.');
        } else {
          text("(faint sobbing) I'm… terribly sorry, Sir.");
        }
      });
      html('<br><br>');
      show(t.girlname, '_girlname');
      html("'s <strong>WILLPOWER (-3)</strong> and <strong>Affection (-5)</strong> toward you have decreased! ");
      s.tear = true;
      text(' ');
      s.masterlove -= 5;
      text(' ');
      t.npc.masterlove -= 5;
      text(' ');
      s.willpower -= 3;
      text(' ');
      t.npc.willpower -= 3;
      text(' ');
      s.scarefactor += 2;
      text(' ');
      t.npc.scarefactor += 2;
      text(' ');
      s.quest_rach = 1;
      text(' ');
      delete s.rachpos;
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (t.genevent === 5) {
    text(' ');
    if (s.staceyspec1 === 1) {
      html(
        " You find Stacey in the sleeping chamber you've assigned to her. The room has already begun to take on a more personal touch, with several books borrowed from your brother's old collection stacked neatly beside her bed. <br>" +
          '<br><strong>Stacey:</strong> ',
      );
      el('em', {}, () => {
        text('Oh. Hello, ');
        show(s.pcFirstName, '$pcFirstName');
        text(
          ". I hope you don't mind me borrowing a few books from the house. I needed something to keep my mind occupied.",
        );
      });
      html(
        '<br><br> She closes one of the volumes and sets it aside. <br><br><strong>Stacey:</strong> <em>' +
          "And about my place in this household... I've been giving it some thought. I know my way around the Academy and could probably be of some use there, but I think my skills would be put to better use as a relic hunter. That way, we could accompany each other on expeditions and investigations.</em>" +
          '<br><br> She gives a small shrug before continuing: <br><br><em>' +
          "In the end, it's your decision. Just tell me where you need me, and I'll do my best. I am forever in your debt.</em>" +
          ' ',
      );
    }
    text(' ');
    if (s.staceyspec1 === 2) {
      html(' <strong>You:</strong> ');
      el('em', {}, () => {
        text(
          'Sounds good. You should also know that as my servant, I expect you to serve me sexually whenever I want it. ',
        );
        if (t.npc.status >= 3) {
          text("Even if I've set you free, you owe me your body to do with as I want.");
        } else {
          text('That liberty comes with your slave contract');
        }
        text(". I'll let you know when (wry smile).");
      });
      html(
        '<br><br>' +
          " You can almost see how Stacey's confidence shrinks away in front of you. She stutters, at first unable to respond, until she manages to regain her mental fortitude after a couple of seconds: <br>" +
          '<br>',
      );
      el('em', {}, () => {
        text('W…What? I thought more highly of you, Mr. ');
        show(s.pcLastName, '$pcLastName');
        text(
          ". Know that I'll REFUSE you that liberty. I'll do anything, b… but never that. Now, please, go. Leave me alone!",
        );
      });
      html(
        "<br><br> Stacey's <strong>WILLPOWER (-8)</strong>, <strong>Happiness (-3)</strong> and <strong>" +
          'Affection (-20)</strong> toward you have decreased! ',
      );
      s.willpower -= 8;
      text(' ');
      s.happiness -= 3;
      text(' ');
      s.masterlove -= 20;
      text(' ');
      s.scarefactor += 3;
      text(' ');
      t.npc.willpower -= 8;
      text(' ');
      t.npc.masterlove -= 20;
      text(' ');
      t.npc.happiness -= 3;
      text(' ');
      delete s.staceyspec1;
      text(' ');
    }
    text(' ');
    if (s.staceyspec1 === 3) {
      html(
        ' <strong>You:</strong> <em>' +
          "Oh, no worries. Help yourself, Stacey. And I'll set you up with something. For now, just relax. Okay?</em>" +
          "<br><br><strong>Stacey:</strong> <em>Yeah, I will. Thanks. I'm glad to have you as my friend.</em>" +
          '<br><br> Her <strong>Happiness (+3)</strong> and <strong>Affection (+4)</strong>' +
          ' toward you have increased! ',
      );
      s.happiness += 3;
      text(' ');
      s.masterlove += 4;
      text(' ');
      t.npc.masterlove += 4;
      text(' ');
      t.npc.happiness += 3;
      text(' ');
      delete s.staceyspec1;
      text(' ');
    }
    text(' ');
  }
  text('  ');
  if (t.genevent === 6 && t.bondblock !== true && s.returned <= 0 && s.bondage <= 0) {
    text(' ');
    t.ran = random(1, 3);
    text(' ');
    t.ran2 = random(1, 6);
    text(' ');
    if (s.girlrollhp === 1) {
      show(t.girlname, '_girlname');
      text(' is currently sitting on a chair in the kitchen, obviously affected by ');
      if (t.sex === 0) {
        text('her');
      } else {
        text('his');
      }
      text(' current state.');
    }
    text(' ');
    if (s.girlrollhp === 2) {
      text('You catch ');
      show(t.girlname, '_girlname');
      text(' in the living room, where ');
      if (t.sex === 0) {
        text("she's");
      } else {
        text("he's");
      }
      text(' currently lying motionless on the sofa.');
    }
    text(' ');
    if (s.girlrollhp === 3) {
      show(t.girlname, '_girlname');
      text(' is currently inside your bathroom, where ');
      if (t.sex === 0) {
        text("she's");
      } else {
        text("he's");
      }
      text(' tending to ');
      if (t.sex === 0) {
        text('her');
      } else {
        text('his');
      }
      text(' wounds.');
    }
    text(' ');
    if (s.girlrollhp === 4) {
      show(t.girlname, '_girlname');
      text(' is lying in ');
      if (t.sex === 1) {
        text('his');
      } else {
        text('her');
      }
      text(' designated room, moving in and out of consciousness.');
    }
    text(' ');
    if (s.girlrollhp === 5) {
      text("You're able to find ");
      show(t.girlname, '_girlname');
      text(' inside the kitchen, where ');
      if (t.sex === 0) {
        text("she's");
      } else {
        text("he's");
      }
      text(' occupied a chair. ');
      if (t.sex === 0) {
        text('The girl');
      } else {
        text('The guy');
      }
      text(' is obviously hurt, seemingly drifting in and out of consciousness. ');
    }
    text(' ');
    if (s.firstsay !== undefined) {
      html('<br><br>');
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.willpower <= 4) {
          text(' ');
          if (t.ran2 === 1) {
            text("I… I'll be right back, ");
            show(s.callname, '$callname');
            text('. I just need to… rest.');
          }
          text(' ');
          if (t.ran2 === 2) {
            text("I'm sorry, ");
            show(s.callname, '$callname');
            text(". I'll be back on my feet in no time.");
          }
          text(' ');
          if (t.ran2 === 3) {
            text('Oh… ');
            show(s.callname, '$callname');
            text('… I think I need help.');
          }
          text(' ');
          if (t.ran2 === 4) {
            text("I'm hurting really bad, ");
            show(s.callname, '$callname');
            text('. Could you… help me?');
          }
          text(' ');
          if (t.ran2 === 5) {
            text("I'm so sorry, ");
            show(s.callname, '$callname');
            text(". I just… can't stand up right now.");
          }
          text(' ');
          if (t.ran2 === 6) {
            text('I just need a couple of hours, ');
            show(s.callname, '$callname');
            text(". I'll be ready for you soon.");
          }
          text(' ');
        } else if (t.willpower <= 19) {
          text(' ');
          if (t.ran2 === 1) {
            text('I think I need the day off, ');
            show(s.callname, '$callname');
            text('. ');
          }
          text(' ');
          if (t.ran2 === 2) {
            text("I'm really not fit for any more… chores today, ");
            show(s.callname, '$callname');
            text('. I hope you understand that.');
          }
          text(' ');
          if (t.ran2 === 3) {
            text("I think I'll stay here for the rest of today if you don’t mind.");
          }
          text(' ');
          if (t.ran2 === 4) {
            text('Ooow…. (incoherent mumblings)…');
          }
          text(' ');
          if (t.ran2 === 5) {
            text('(Incoherent mumblings)');
          }
          text(' ');
          if (t.ran2 === 6) {
            text('I… Need… help. Can you spare a stim, ');
            show(s.callname, '$callname');
            text('?');
          }
          text(' ');
        } else if (t.willpower <= 49) {
          text(' ');
          if (t.ran2 === 1) {
            text('(Incoherent mumblings)');
          }
          text(' ');
          if (t.ran2 === 2) {
            text("Can you help me? I'm hurting really bad.");
          }
          text(' ');
          if (t.ran2 === 3) {
            text("Aww…. Fuck… I'm so exhausted…");
          }
          text(' ');
          if (t.ran2 === 4) {
            text('This is just… too much…');
          }
          text(' ');
          if (t.ran2 === 5) {
            text("Ooow…. Fuck… I don't feel so good.");
          }
          text(' ');
          if (t.ran2 === 6) {
            text("Damn… I… I can't stand up.");
          }
          text(' ');
        } else {
          text(' ');
          if (t.ran2 === 1) {
            if (t.masterlove >= 30) {
              text("This soldier won't be getting up anytime soon I'm afraid.");
            } else {
              text('Aww… Leave me alone…');
            }
          }
          text(' ');
          if (t.ran2 === 2) {
            text('(Incoherent mumblings)');
          }
          text(' ');
          if (t.ran2 === 3) {
            text('(Silence)');
          }
          text(' ');
          if (t.ran2 === 4) {
            text('You…. You don’t happen to have a stim to spare?');
          }
          text(' ');
          if (t.ran2 === 5) {
            if (t.sex === 1) {
              text('Oow… That last bullet I took is still lodged inside my body. ');
              if (t.masterlove >= 40) {
                text('You got a stim to spare, brother?');
              }
            } else {
              text('Ooow… Fuck…');
            }
          }
          text(' ');
          if (t.ran2 === 6) {
            text('I need help… Can barely keep my eyes open.');
          }
          text(' ');
        }
        text(' ');
      });
      text(' ');
    }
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
    t.stimcheck = 1;
    text(' ');
  }
  text('  ');
  if (t.genevent === 7) {
    text(' ');
    t.ran2 = random(1, 6);
    text(' ');
    addmins(6);
    text(' ');
    s.daycount += 1;
    text(' You apply a tendstim to ');
    show(t.girlname, '_girlname');
    text(", hoping that it'll be enough for ");
    if (t.sex === 0) {
      text('her');
    } else {
      text('him');
    }
    html(' to recover. <br><br>');
    el('strong', {}, () => {
      show(t.girlname, '_girlname');
      text(':');
    });
    text(' ');
    el('em', {}, () => {
      text(' ');
      if (t.npc.masterlove >= 30 && t.npc.scarefactor <= 1) {
        text(' ');
        if (t.ran2 === 1) {
          text('Thank you. I should be okay now. Back to my duties.');
        }
        text(' ');
        if (t.ran2 === 2) {
          text('Wow. Feeling much better now. Those things are really marvelous. ');
        }
        text(' ');
        if (t.ran2 === 3) {
          text('Thanks. Feeling better already.');
        }
        text(' ');
        if (t.ran2 === 4) {
          text('Just what I needed. Thank you.');
        }
        text(' ');
        if (t.ran2 === 5) {
          text("Wow. I'm all good now! Thank you.");
        }
        text(' ');
        if (t.ran2 === 6) {
          text('Yikes. What a rush. I feel better already. Thank you.');
        }
        text(' ');
      } else {
        text(' ');
        if (t.npc.willpower <= 4) {
          text(' ');
          if (t.ran2 === 1) {
            text("Thank… you. You're really kind, ");
            show(s.callname, '$callname');
            text('.');
          }
          text(' ');
          if (t.ran2 === 2) {
            text('You are the kindest person in Ikaanos. Thank you (fake smile).');
          }
          text(' ');
          if (t.ran2 === 3) {
            text('Oww… I feel better now.');
          }
          text(' ');
          if (t.ran2 === 4) {
            text('Thank… You… Sir. What… Where do you want me now?');
          }
          text(' ');
          if (t.ran2 === 5) {
            text('Oh. Thank you.');
          }
          text(' ');
          if (t.ran2 === 6) {
            text('Oh. That was unexpected. Thank you, ');
            show(s.callname, '$callname');
            text('.');
          }
          text(' ');
        } else {
          text(' ');
          if (t.ran2 === 1) {
            text('Yikes. Generous of you (fake smile).');
          }
          text(' ');
          if (t.ran2 === 2) {
            text('Well, thank you. Unexpected kindness. Nothing wrong with that.');
          }
          text(' ');
          if (t.ran2 === 3) {
            text('Ooow… Didn’t expect that.');
          }
          text(' ');
          if (t.ran2 === 4) {
            text('Ouch. Well, thanks I guess (fake smile).');
          }
          text(' ');
          if (t.ran2 === 5) {
            text('(Long pause) Well… Thank you. Feeling better already.');
          }
          text(' ');
          if (t.ran2 === 6) {
            text('I didn’t expect that. Thanks, I guess.');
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
  if (t.genevent === 8) {
    html(
      " You catch Armand outside your office. He's looking unusually stressed and greets you with a discrete nod. <br>" +
        '<br><strong>Armand:</strong> <em>' +
        "Got a minute? I have an important matter to discuss. I'm sorry it can't wait.</em> ",
    );
  }
  text(' ');
  if (t.genevent === 9) {
    text(' ');
    t.ran = random(1, 5);
    text(' ');
    t.ran2 = random(1, 5);
    text(' ');
    if (t.ran === 1) {
      show(t.girlname, '_girlname');
      text(' is currently going through a wardrobe closet in her designated sleeping chamber.');
    }
    text(' ');
    if (t.ran === 2) {
      text('You catch ');
      show(t.girlname, '_girlname');
      text(" outside in your yard, discussing something with a local peddler who's just arrived at your gates.");
    }
    text(' ');
    if (t.ran === 3) {
      text('You catch ');
      show(t.girlname, '_girlname');
      text(' sitting in your living room reading a magazine.');
    }
    text(' ');
    if (t.ran === 4) {
      text('You stumble upon ');
      show(t.girlname, '_girlname');
      text(" outside in your yard, where she's talking to another local girl living a few houses down the street.");
    }
    text(' ');
    if (t.ran === 5) {
      text('You catch ');
      show(t.girlname, '_girlname');
      text(' speaking to one of your other household members inside the kitchen.');
    }
    html('<br><br>');
    el('strong', {}, () => {
      show(t.girlname, '_girlname');
      text(':');
    });
    text(' ');
    el('em', {}, () => {
      text(' ');
      if (t.ran === 1) {
        text(' ');
        if (t.ran2 === 1) {
          text("There's nothing here I can wear. So stupid.");
        }
        text(' ');
        if (t.ran2 === 2) {
          text('This piece must be a decade old. Definitely not something I can wear.');
        }
        text(' ');
        if (t.ran2 === 3) {
          text("(Mumbles) Too old… Too dark… Makes me look fat… Yikes. There's nothing here I can wear.");
        }
        text(' ');
        if (t.ran2 === 4) {
          text('Fuck. This wardrobe smells like piss. (Mumbles) We really need better maids.');
        }
        text(' ');
        if (t.ran2 === 5) {
          text("(Talking to herself) What's this? Who put this filth inside my wardrobe?");
        }
        text(' ');
      }
      text(' ');
      if (t.ran === 2) {
        text(' ');
        if (t.ran2 === 1) {
          text('Next time, bring back something we can actually use. Got it?');
        }
        text(' ');
        if (t.ran2 === 2) {
          text(
            "Oh, and by the way. That other guy, your… brother? He smells really bad. Maybe it's best if you do the deliveries from now on.",
          );
        }
        text(' ');
        if (t.ran2 === 3) {
          text(
            "This dress looks too cheap. There's nothing here for me. We're not a Westside assembly crew, you realize that? Have a nice day.",
          );
        }
        text(' ');
        if (t.ran2 === 4) {
          text('Oh. I like these. Why don’t you come back with more next time? ');
        }
        text(' ');
        if (t.ran2 === 5) {
          text("Only a handful of women look good enough to wear these. I'll take two. ");
          s.take = 3;
          t.cashev = either(50, 150, 200);
        }
        text(' ');
      }
      text(' ');
      if (t.ran === 3) {
        text(' ');
        if (t.ran2 === 1) {
          text('(Muttering) Leslie Winnipeg is so full of it…');
        }
        text(' ');
        if (t.ran2 === 2) {
          text("(Low voice) Girl, you can't look good even if try…");
        }
        text(' ');
        if (t.ran2 === 3) {
          text('(Low voice) Damn. They really need a better photographer. Or better models.');
        }
        text(' ');
        if (t.ran2 === 4) {
          text('(Laughter, looks down at magazine) Stupid cunt. You can never survive the intrigues at the palace.');
        }
        text(' ');
        if (t.ran2 === 5) {
          text('(Mumbles) Hmm… I like this hairstyle…');
        }
        text(' ');
      }
      text(' ');
      if (t.ran === 4) {
        text(' ');
        if (t.ran2 === 1) {
          text("(Laughter) I know! She's so fucking ugly. And still got that attitude.");
        }
        text(' ');
        if (t.ran2 === 2) {
          text("Yeah, she definitely looks like a pig in that new dress. Can't believe she wants to wear it.");
        }
        text(' ');
        if (t.ran2 === 3) {
          text(
            "You should come to one of our parties. We're always having such a blast. Better than those assembly guys you're hanging with.",
          );
        }
        text(' ');
        if (t.ran2 === 4) {
          text('That new dress you have looks…. Really nice (fake smile). ');
        }
        text(' ');
        if (t.ran2 === 5) {
          text(
            "(Gasps) Did she really? That fucking cunt. I swear I'll stick her eyes out if she ever tries that with me.",
          );
        }
        text(' ');
      }
      text(' ');
      if (t.ran === 5) {
        text(' ');
        if (t.ran2 === 1) {
          text('You really have to skip that attitude. Doesn’t work with me.');
        }
        text(' ');
        if (t.ran2 === 2) {
          text('I know… I know… He makes me feel really special (smile). You got someone?');
        }
        text(' ');
        if (t.ran2 === 3) {
          text(
            'Yeah, it takes a special girl to accomplish that. I can teach you if you want. We can become really good friends.',
          );
        }
        text(' ');
        if (t.ran2 === 4) {
          text("She did what? That fucking bitch! I can't believe it.");
        }
        text(' ');
        if (t.ran2 === 5) {
          text("No, you can't be serious? What a fucking attitude. ");
        }
        text(' ');
      }
      text(' ');
    });
    text(' ');
    if (t.cashev >= 1) {
      html('<br><br>');
      el('strong', {}, () => {
        show(t.cashev, '_cashev');
        text(' dollars removed from Inventory!');
      });
      s.cash -= t.cashev;
      html('<br><br>');
      show(t.girlnames, '_girlnames');
      html(' <strong>Defiance (+1)</strong> has increased! ');
      s.defcount += 1;
      text(' ');
    }
    html(
      '<br><br>' +
        ' She spends another minute doing what she was doing before returning to her previous tasks. <br><br>',
    );
    el('strong', {}, () => {
      show(t.girlname, '_girlname');
      text(':');
    });
    text(' ');
    el('em', {}, () => {
      text(' ');
      if (t.ran2 === 1) {
        text('Ah, ');
        show(s.pcFirstName, '$pcFirstName');
        text('. You wanted something… dear?');
      }
      text(' ');
      if (t.ran2 === 2) {
        text('Oh, hello. You wanted me for something?');
      }
      text(' ');
      if (t.ran2 === 3) {
        if (t.npc.masterlove <= 50) {
          text('(Looks at you) Please, move.');
        } else {
          text('(Looks at you) Ah, hello. What did you want?');
        }
      }
      text(' ');
      if (t.ran2 === 4) {
        text('(Looks at you) Oh. Mr. ');
        show(s.pcLastName, '$pcLastName');
        text('. Can I help you?');
      }
      text(' ');
      if (t.ran2 === 5) {
        text('Oh, ');
        show(s.pcFirstName, '$pcFirstName');
        text('. Did you want me for something?');
      }
      text(' ');
    });
    text(' ');
  }
  text('  ');
  if (t.genevent === 10) {
    html(
      ' Kansas Adler is currently inspecting his new home, walking around confidently in the hallways, greeting every (beautiful enough) girl he meets with an ingratiating smile. <br>' +
        '<br><strong>Kansas Adler:</strong> <em>Hey, brother.  <br><br>' +
        " Alright, I've gotten my bearings. Not what I'm used to but it'll do just fine. Happy to be here.  <br>" +
        '<br> I got a small list of demands, if you don’t mind hearing them. <br><br>' +
        " I'd prefer a private bedroom shared with a willing girl. Young and with the average Golden Dragon beauty. I don’t want any other roommates except my bed warmer. Undisturbed sleep is vital for a man's health. The room should also contain the standard comfort one could expect. Nothing imperial but maybe a hakusan-bolstered mattress, a quilted cover and a soft, pre-Severance rug. You get the idea. It'll make me feel at home (friendly smile).    <br>" +
        '<br>' +
        " I'd also appreciate a daily, hearty meal. Again, nothing fancy; I like seasoned salmon, grown in Lake City ponds. We can alternate that with peppered venison and honey-soaked ribs. (Laughter) I know you got chefs who do all that, not my intention to treat you like a waiter. Pass that on to them, will you. <br>" +
        '<br>' +
        " I ALSO like to work. I'd be an excellent captain when we're not out on adventures, or a herald, travelling between courts, enjoying their hospitality, or I could pass my wisdom on to others as an educator. That's up to you, my friend.  <br>" +
        '<br>' +
        ' I don’t enjoy being out too early in the morning. Anything "good" should happen after 10 pm. I hope you can respect that too.  <br>' +
        '<br>' +
        " Anyway, that should be all. Again, I'm really intrigued to be here and I'm looking forward to our first adventure together.  <br>" +
        "<br> Alright, I'll continue my tour. </em> ",
    );
    delete s.kansasfirst;
    text(' ');
  }
  text('   ');
  if (t.genevent === 11) {
    text(' ');
    t.ran = random(1, 5);
    text(' ');
    t.ran2 = random(1, 5);
    text(' ');
    if (s.dengihome === undefined) {
      text(' ');
      if (t.ran === 1) {
        text('You find ');
        show(t.girlname, '_girlname');
        text(' staring out the windows on the second floor, looking noticeably frightened.');
      }
      text(' ');
      if (t.ran === 2) {
        text('You find ');
        show(t.girlname, '_girlname');
        text(' in your living room sitting with her head behind her knees, obviously scared about something.');
      }
      text(' ');
      if (t.ran === 3) {
        text('You catch ');
        show(t.girlname, '_girlname');
        text(
          " out in your yard where she's moving back and forth underneath the old oak tree. She looks frightened, probably due to the ongoing siege of Ikaanos.",
        );
      }
      text(' ');
      if (t.ran === 4) {
        text('You find ');
        show(t.girlname, '_girlname');
        text(
          " inside her designated sleeping chamber, where she going through her stuff. You notice how she's trembling, obviously feeling terribly frightened.",
        );
      }
      text(' ');
      if (t.ran === 5) {
        show(t.girlname, '_girlname');
        text(
          " is currently inside one of the upper rooms where she's looking out through a window. She seems noticeably frightened, her gaze fixed at the billowing smoke climbing over the horizon further down south.",
        );
      }
      html('<br><br>');
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.ran === 1) {
          text(
            "Oh. Hello. Sorry, I'm just so scared. Do you think they'll reach us? The dengis I mean. I know the last wave was pushed back but people say their numbers are… like the sand.",
          );
        }
        text(' ');
        if (t.ran === 2) {
          text('Oh, ');
          show(s.callname, '$callname');
          text(
            ". Sorry. I just can't focus. I'm scared. W… Will we survive? People are saying the dengis can't be defeated. That they're… like… like prowlers, but worse.",
          );
        }
        text(' ');
        if (t.ran === 3) {
          text(
            "(Long pause) Sorry, I'll get back to my chores. I'm just so… scared. I've heard stories about what the dengis do to us and… and that… that we're doomed.",
          );
        }
        text(' ');
        if (t.ran === 4) {
          text('(Faint sobbing) Hi. Oh, ');
          show(s.callname, '$callname');
          text(
            ". Sorry, I'm just… really scared. You think the dengis will reach Redhaven? I've heard what they're doing to their captives. Sounds so… unreal. ",
          );
          if (s.courtlevel >= 4 && t.npc.status === 10) {
            html("<br><br> Isn't there something I can do? I feel so helpless, even as a Senator's wife. ");
          }
        }
        text(' ');
        if (t.ran === 5) {
          text('Oh… Hello, ');
          show(s.callname, '$callname');
          text(". (Long pause) What do you think the dengis will do to us if they reach Redhaven? I'm so scared. ");
          if (s.courtlevel >= 5) {
            text(
              "I don't see many republic soldiers around. Isn't there something you can do? I mean, you are a senator after all. ",
            );
          }
        }
        text(' ');
      });
      t.endok = false;
      html('<br><br>');
      show(t.girlnames, '_girlnames');
      html(' <strong>Happiness (-3)</strong> has decreased! ');
      t.npc.happiness -= 3;
      text(' ');
      s.happiness -= 3;
      text(' ');
    }
    text(' ');
    if (s.dengihome === 2) {
      text(' ');
      delete s.checkdengihome;
      text(' ');
      t.ran = random(1, 5);
      text(' ');
      t.ran2 = random(1, 5);
      html(' <strong>You:</strong> ');
      el('em', {}, () => {
        text(' ');
        if (t.ran === 1) {
          text("You don’t have to worry. Humanity is strong. We've survived greater calamities than this. Trust me, ");
          show(t.girlname, '_girlname');
          text('. Everything will be well.');
        }
        text(' ');
        if (t.ran === 2) {
          text('No need to worry. You got me as your protector. I will not let anything happen to House ');
          show(s.pcLastName, '$pcLastName');
          text('. Rest assured.');
        }
        text(' ');
        if (t.ran === 3) {
          show(t.girlname, '_girlname');
          text(
            ", I understand if you're afraid. But we are strong. Ikaanos has many able-bodied men who'll defend our great city. This is not the first time we've lived through a dark age. ",
          );
        }
        text(' ');
        if (t.ran === 4) {
          text(
            "I will never let anything happen to you. Rest assured. Not only is Ikaanos a powerful city, I will also personally make sure that the dengis stay out of Redhaven. I'm preparing a party as we speak. A death squad that'll crush their deformed skulls against the tarmac in Kasey's Park.",
          );
        }
        text(' ');
        if (t.ran === 5) {
          text(
            "(Laughter) You don’t have to worry. I'll protect you and this household. No dengi is getting through these gates. Rest assured.",
          );
        }
        text(' ');
      });
      text(' ');
      include('DiceRolls');
      t.charm = true;
      s.chance = s.mastercharm;
      s.chance -= s.skillroll;
      if (t.npc !== undefined) {
        s.chance += setup.raanaNinaMoodBonusV1641(t.npc);
      }
      if (t.npc !== undefined && t.npc.raanaVeraKestrel === true && t.npc.raanaEvilBitch === true) {
        text(' ');
        if (s.masterwill < t.npc.willpower) {
          s.chance -= 100;
          text(' ');
        } else if (s.masterwill < t.npc.willpower + 40) {
          s.chance -= 30;
          text(' ');
        }
      }
      s.chance += t.npc.respect;
      s.chance -= 15;
      if (s.dengi_men >= 5000) {
        s.chance -= 15;
      }
      if (s.dengi_men >= 4000) {
        s.chance -= 5;
      }
      if (s.dengi_men >= 3000) {
        s.chance -= 5;
      }
      if (s.dengi_men <= 1000) {
        s.chance += 10;
      }
      html('<br><br>');
      if (s.chance >= 1) {
        text(' ');
        include('Success');
        html('<br><br> Your words comfort ');
        show(t.girlname, '_girlname');
        html(", who's feeling a little less scared than before. <br><br>");
        el('strong', {}, () => {
          show(t.npc.girlname, '_npc.girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (t.ran === 1) {
            text('Thank you. I feel a bit better already.');
          }
          text(' ');
          if (t.ran === 2) {
            text("I'm glad to be part of your household, Mr. ");
            show(s.pcLastName, '$pcLastName');
            text('. I truly am. Thank you. I feel better already.');
          }
          text(' ');
          if (t.ran === 3) {
            text(
              "(Sigh) I guess you're right. We can prevail. We all have to chip in. I'll do my part. I promise. (Long pause) Alright. I can't just linger here all day. Thank you for making me feel better.",
            );
          }
          text(' ');
          if (t.ran === 4) {
            text("Thank you. I really needed to hear that. I'm happy I have you, ");
            show(s.callname, '$callname');
            text(". I don’t know what I'd do otherwise.");
          }
          text(' ');
          if (t.ran === 5) {
            text("(Sigh) I know you're right. Thank you. I don’t know what I'd do without you, ");
            show(s.callname, '$callname');
            text(". I'm so glad I'm living in this household. I feel safe.");
          }
          text(' ');
        });
        html(
          '<br><br> Her <strong>Happiness (+2)</strong> and <strong>Affection (+2)</strong>' +
            ' toward you have increased! ',
        );
        s.happiness += 2;
        text(' ');
        s.masterlove += 2;
        text(' ');
      } else {
        text(' ');
        include('Fail');
        html('<br><br> Your words fail to comfort ');
        show(t.npc.girlname, '_npc.girlname');
        text(', who mumbles something incomprehensive in return. ');
      }
      html(
        '<br><br>' +
          " She's eventually able to pull out from her distress and continue with whatever chores she was doing before. ",
      );
      delete t.stopall;
      text(' ');
      delete t.nointer;
      text(' ');
      delete t.genevent;
      text(' ');
      s.dengihome = 4;
      text(' ');
    }
    text(' ');
    if (s.dengihome === 3) {
      text(' ');
      delete s.checkdengihome;
      text(' You ignore ');
      show(t.girlname, '_girlname');
      text(' and let your ');
      show(t.callit, '_callit');
      html(" dwell in her fears alone.  <br><br> She's back doing her regular duties after a couple of minutes. ");
      t.jad = random(1, 15);
      text(' ');
      if (t.jad <= 5 && t.npc.traitjaded <= 99) {
        html('<br><br> Her <strong>Jaded Trait value (+1)</strong> has increased! ');
        t.npc.traitjaded += 1;
        text(' ');
      }
      text(' ');
      delete t.stopall;
      text(' ');
      delete t.nointer;
      text(' ');
      delete t.genevent;
      text(' ');
      s.dengihome = 4;
      text(' ');
    }
    text(' ');
  }
  text('   ');
  if (t.genevent === 12) {
    text(' ');
    t.ran = random(1, 4);
    text(' ');
    t.ran2 = random(1, 8);
    text(' ');
    if (t.ran === 1) {
      show(t.girlname, '_girlname');
      text(' is currently tending to her official SGPD-issued 9mm pistol.');
    }
    text(' ');
    if (t.ran === 2) {
      show(t.girlname, '_girlname');
      text(' is helping herself to some water. She looks pretty beat.');
    }
    text(' ');
    if (t.ran === 3) {
      show(t.girlname, '_girlname');
      text(' looks exhausted, having recently returned from her duties over at the SGPD headquarters.');
    }
    text(' ');
    if (t.ran === 4) {
      show(t.girlname, '_girlname');
      text(' seems exhausted but still tries to get some late-hour chores done.');
    }
    html('<br><br>');
    t.group = either(
      'raiders',
      'child molesters',
      'bandits',
      'bootleggers',
      'mercenaries',
      'rapists',
      'hoodlums',
      'cultists',
      'death cult members',
      'Lesano cultists',
      'rogue space marines',
    );
    t.place = either(
      'Marston Swamps',
      'Marston Avenue',
      'Westside Slums',
      "Kasey's Park",
      'The Docks',
      'Ishir Valley',
      'Lower Raikan',
      'Myrdalen',
      'The Vereno District',
      'Stokke Hills',
      'Westside',
    );
    el('strong', {}, () => {
      show(t.girlname, '_girlname');
      text(':');
    });
    text(' ');
    el('em', {}, () => {
      text(' ');
      if (t.ran2 === 1) {
        text("Hey! How's things? Damn. We chased some ");
        show(t.group, '_group');
        text(" today, I've spent several hours running all over ");
        show(t.place, '_place');
        text(". I'm beat. Wanna go grab something to eat? ");
        t.stamup = true;
        text(' ');
      }
      text(' ');
      if (t.ran2 === 2) {
        show(s.callname, '$callname');
        text(". I didn’t see you coming. It's been a busy day today. You wouldn't imagine what I've been through.");
      }
      text(' ');
      if (t.ran2 === 3) {
        text('Hey! Guess what I did today. We helped the space marines take down a group of ');
        show(t.group, '_group');
        text(' in ');
        show(t.place, '_place');
        text('. I saw some real action. ');
        t.rangedup = true;
        text(' ');
      }
      text(' ');
      if (t.ran2 === 4) {
        text("Hey. What's up? Something happening tonight? I've been chasing a group of ");
        show(t.group, '_group');
        text(' all day so I could use some diversion.');
      }
      text(' ');
      if (t.ran2 === 5) {
        text('Hey, ');
        show(s.callname, '$callname');
        text(". What's up?");
      }
      text(' ');
      if (t.ran2 === 6) {
        text("Well, hello. How have your day been? I've tracked a group of ");
        show(t.group, '_group');
        text(' today, hiding out somewhere in ');
        show(t.place, '_place');
        text(". I can't feel my feet anymore. ");
        t.stamup = true;
        text(' ');
      }
      text(' ');
      if (t.ran2 === 7) {
        text('Hey! Did you hear? I think they mentioned it on the radio. SGPD took down a group of ');
        show(t.group, '_group');
        text(' today. They were hiding out in ');
        show(t.place, '_place');
        text(", of all places. Anyway. What's up with you?");
      }
      text(' ');
      if (t.ran2 === 8) {
        text('Oh, hello, Sir. I think I need a distraction. Awful day at work. Wanna do something?');
      }
      text(' ');
    });
    text(' ');
    delete s.serfsay;
    text(' ');
    if (t.rangedup === true && t.npc.ranged <= 99) {
      html('<br><br>');
      show(t.girlnames, '_girlnames');
      html(' <strong>Ranged skill (+1)</strong> has increased! ');
      t.npc.ranged += 1;
      text(' ');
    }
    text(' ');
    if (t.stamup === true && t.npc.maxstamina <= 89) {
      html('<br><br>');
      show(t.girlnames, '_girlnames');
      html(' <strong>STAMINA (+1)</strong> has increased! ');
      if (s.tempstamina >= 15) {
        text(' ');
        s.tempstamina -= 10;
        text(' ');
        t.npc.tempstamina -= 10;
        text(' ');
      }
      text(' ');
      t.npc.maxstamina += 1;
      text(' ');
      s.maxstamina += 1;
      text(' ');
    }
    text(' ');
  }
  text('   ');
  if (t.genevent === 13) {
    text(' ');
    if (s.smrariasay1 === 1) {
      html(
        ' <strong>Aria:</strong> <em>' +
          'It’s good to be back, Master. Things were… different on USS Seneca. Structured, distant. Here, it feels more real. I understand my place and I’m ready to resume my role - if that’s still what you want from me.</em>' +
          '<br><br> Aria kneels briefly in front of you, like a quiet gesture of respect.  <br><br><strong>' +
          'Aria:</strong> <em>' +
          'I’m happy to begin where I left off. Know that I am truly yours and that every part of my body and mind are here to serve you.</em>' +
          '  ',
      );
    }
    text(' ');
    delete s.smrariasay1;
    text(' ');
    t.showsmraria = true;
    text(' ');
  }
  text('   ');
  if (t.genevent === 14) {
    html(
      ' You catch Louisiana walking around in the main hallway, stroking her hands across the old wooden boards with dignity and reverence. <br>' +
        '<br><strong>Louisiana:</strong> <em>' +
        'My memories of this house are clearer than I thought they would be. Such a long time ago – still feels like yesterday. <br>' +
        '<br>' +
        " Oh, and if you wouldn't mind, there's a place in the basement I'd like to investigate. If it's okay with you. This might require an… invasive action, so I thought it would be best to ask first. </em>" +
        '<br><br><div class="blink_me"> <strong>New POI added (Manage House &gt; Basement)!</strong> </div>',
    );
    s.missiontake = true;
    s.luitalk1 = 1;
  }
  text('   ');
  if (t.genevent === 15) {
    html(
      " Arizona is currently busy investigating her new home. While it's far from the grandeur of The Republic Palace, she looks very excited and content.  <br>" +
        '<br><strong>Arizona:</strong> ',
    );
    el('em', {}, () => {
      html(
        "It feels like I've just arrived at the dorms of The Academy or something. A new, blank page, free from the suffocating atmosphere at my old home. (Smiles) I'm so looking forward to our future together, honey.  <br>" +
          '<br>' +
          " Oh. And I'm perfectly fine with you deciding on what I should do. You've been my guide before, when we toured the city together. Now guide me through the act of actually LIVING as a real Ikaanian. I put my trust in you, again, and will oblige with whatever you decide, as long as you respect my visions and my goals. <br>" +
          '<br>' +
          " And my first goal should be to start preparing for assuming the throne as Mayor of Ikaanos. But to do that, I'm gonna need your help, ",
      );
      show(s.pcFirstName, '$pcFirstName');
      text('.  ');
    });
    html('<br><br><strong>New Trait added (Arizona):</strong> Mayor of Ikaanos. ');
    s.missiontake = true;
    text(' ');
  }
  text('   ');
  if (t.genevent === 16) {
    text(' ');
    if (s.valksay1 === 0) {
      text(' You catch ');
      show(s.girlname, '$girlname');
      html(" outside in your yard, where she's suspiciously eyeing the guard towers. <br><br>");
      el('strong', {}, () => {
        show(s.girlname, '$girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text('(Confident smile) So… ');
        show(s.mctitle, '$mctitle');
        text(
          '. What exactly are your plans for me? You should know I am a raven who likes to spread her wings and fly alone.',
        );
      });
      text(' ');
    }
    text(' ');
    if (s.valksay1 === 1) {
      html(
        ' <strong>You:</strong> <em>' +
          "It all depends on you, really. You're here to prove yourself – if I find you can become a valuable member of my Great House, your status and influence will rise accordingly. I've understood you're a girl with many good skills and I'd hate to see all that potential wasted. <br>" +
          '<br>' +
          ' Join and aid my household, both in body and in spirit, and I guarantee you will be rewarded and honored. </em>' +
          '<br><br>',
      );
      el('strong', {}, () => {
        show(s.girlname, '$girlname');
        text(':');
      });
      html(
        ' <em>' +
          "(Long pause) Not the answer I expected. Maybe I've misunderstood you. We'll see how things go. … Our destiny is written in the stars. You did defeat me in combat and for that, you have my respect. At least for now.</em>" +
          '<br><br>',
      );
      delete s.valksay1;
      delete t.stopall;
      delete t.nointer;
      delete t.hideopaq;
      show(s.girlnames, '$girlnames');
      html(
        ' <strong>Respect (+2)</strong>, <strong>WILLPOWER (+2)</strong> and <strong>Affection (+3)</strong>' +
          ' toward you have increased! ',
      );
      s.respect += 2;
      text(' ');
      s.willpower += 2;
      text(' ');
      s.masterlove += 3;
      text(' ');
    }
    text(' ');
    if (s.valksay1 === 2) {
      html(
        ' <strong>You:</strong> <em>' +
          'Well, those wings have been clipped. You are a slave and will act accordingly. If I demand something from you; be it military, domestic or sexual chores, you say "Yes, Master" and comply. Understood?</em>' +
          '<br><br> Due to ',
      );
      show(s.girlnames, '$girlnames');
      html(
        ' vulnerable state, your words strike her like a sledgehammer. After a couple of seconds of silence, she tries to muster all her remaining pride and answers back: <br>' +
          '<br><em>' +
          '(Smiles) Go ahead and try me, "Master". A wingless raven still knows how to tear with its claws. Take one wrong step, and I guarantee you it\'ll turn ugly. </em>',
      );
      delete s.valksay1;
      delete t.stopall;
      delete t.nointer;
      delete t.hideopaq;
      html('<br><br>');
      show(s.girlnames, '$girlnames');
      html(
        ' <strong>WILLPOWER (-4)</strong> and <strong>Affection (-6)</strong> toward you have decreased! <br>' +
          '<br> Her <strong>Anger (+3)</strong> has also increased! ',
      );
      s.scarefactor += 3;
      text(' ');
      s.willpower -= 4;
      text(' ');
      s.masterlove -= 6;
      text(' ');
    }
    text(' ');
  }
  text('   ');
  if (t.genevent === 17) {
    text(' ');
    t.bj = true;
    text(' ');
    t.roll = random(1, 5);
    text(' ');
    t.roll2 = random(1, 10);
    text(' ');
    if (t.roll === 1) {
      text('You catch ');
      show(s.girlname, '$girlname');
      text(
        " in your living room, where she's currently taking a break from her usual chores. The girl looks a bit off, her face pale and eyes disoriented.",
      );
    }
    text(' ');
    if (t.roll === 2) {
      text('You find ');
      show(s.girlname, '$girlname');
      text(
        " lying on the couch in the living room. The girl looks ill, like she's been hit by a bad strain of Raanic flu.",
      );
    }
    text(' ');
    if (t.roll === 3) {
      text('You find ');
      show(s.girlname, '$girlname');
      text(" pacing restlessly through the hallway, looking as if she's been anxiously waiting for you to show up.");
    }
    text(' ');
    if (t.roll === 4) {
      text('You find ');
      show(s.girlname, '$girlname');
      text(
        ' sitting quietly at the kitchen table with an untouched drink in front of her. The girl looks exhausted, and she immediately turns her attention toward you the moment you enter the room.',
      );
    }
    text(' ');
    if (t.roll === 5) {
      text('You discover ');
      show(s.girlname, '$girlname');
      text(
        " standing by the bedroom window with a restless expression. She quickly turns around as you approach, looking oddly relieved that you've finally appeared",
      );
      if (t.npc.masterlove <= 19) {
        text(' - despite the general aversion she feels toward you');
      }
      text('.');
    }
    html('<br><br>');
    el('strong', {}, () => {
      show(t.girlname, '_girlname');
      text(':');
    });
    text(' ');
    el('em', {}, () => {
      text(' ');
      if (t.npc.masterlove <= 19 || t.npc.scarefactor >= 4) {
        text(' ');
        if (t.willpower <= 9) {
          text('  ');
          if (t.roll2 === 1) {
            text('(Fake smile) Hello, ');
            show(s.callname, '$callname');
            text('. I… I need something… And you probably know what that is. I almost feel sick.');
          }
          text(' ');
          if (t.roll2 === 2) {
            text('Greetings venerable ');
            show(s.callname, '$callname');
            text(
              '. (Long pause) I… Would it be possible if I could… If you could cum in my mouth? I need another load…',
            );
          }
          text(' ');
          if (t.roll2 === 3) {
            text('(Exhausted look) I feel sick, ');
            show(s.callname, '$callname');
            text('. Would it be possible if I… If I could get a load of semen from you? ');
          }
          text(' ');
          if (t.roll2 === 4) {
            text('Hello, ');
            show(s.callname, '$callname');
            text(
              ". (Craving voice) I… have a small request if it's not too much. Please, allow me to blow your sacred cock. (Fake smile) I will make it really nice for you, I promise. And I'll happily take your load in my mouth.",
            );
          }
          text(' ');
          if (t.roll2 === 5) {
            text('(Tired gaze) Greetings, ');
            show(s.callname, '$callname');
            text('. You want me to go down on you? (Fake smile) It would make your ');
            show(t.callit, '_callit');
            text(' very happy.');
          }
          text(' ');
          if (t.roll2 === 6) {
            text('(Craving look) Oh. Hello, ');
            show(s.callname, '$callname');
            text('. (Pauses) Are you… perhaps interested in receiving a blowjob? That would make your ');
            show(t.callit, '_callit');
            text(" very happy, and I promise I'll make you happy too.");
          }
          text(' ');
          if (t.roll2 === 7) {
            text(
              '(Moves toward you, shaking, and gently grabs your groin) I believe this sack needs to be emptied. It is my most sacred duty. Please, allow me to… relieve you, ',
            );
            show(s.callname, '$callname');
            text('. ');
          }
          text(' ');
          if (t.roll2 === 8) {
            text(
              'Greetings. Would you… prefer getting a blowjob? (Shivering, craving voice) I would be more than willing to… assist with that.',
            );
          }
          text(' ');
          if (t.roll2 === 9) {
            text('Greetings, ');
            show(s.callname, '$callname');
            text('. Is it time for… my sacred duties? I would… love it if you could cum in my mouth.');
          }
          text(' ');
          if (t.roll2 === 10) {
            text('(Craving voice) Oh. There you are… Please, your ');
            show(t.callit, '_callit');
            text(' needs another shot of your cum, ');
            show(s.callname, '$callname');
            text('. Grant me that wish, I beg you.');
          }
          text(' ');
        } else {
          text('  ');
          if (t.roll2 === 1) {
            text('(Sighs) Oh, there you are… I don’t… I fucking need another shot of your cum. Please, I beg you.');
          }
          text(' ');
          if (t.roll2 === 2) {
            text(
              "(Sighs and gives you an angry stare) I normally wouldn't ask for this but… I need… you… and your cum… I can't think straight.",
            );
          }
          text(' ');
          if (t.roll2 === 3) {
            text(
              "(Angry stare) I hate you but I… can't fight this… I need your cum. I'll give you a blowjob if you finish really quick, okay?",
            );
          }
          text(' ');
          if (t.roll2 === 4) {
            text(
              "(Angry gaze) I… Ah… Fuck… I need your manjuices. I'll blow you, I'll blow you good, if you promise to finish quickly. I'll swallow everything and be a good girl.",
            );
          }
          text(' ');
          if (t.roll2 === 5) {
            text(
              "Okay, you've won. I'll be a good girl and blow your cock. (Desperate voice) I need your cum… Fuck… This is so wrong.",
            );
          }
          text(' ');
          if (t.roll2 === 6) {
            text(
              "(Long, angry stare) So… You got me. I'll do my female duties and blow that shaft of yours. I can't think straight.",
            );
          }
          text(' ');
          if (t.roll2 === 7) {
            text("So… You've won me over you bastard… (Long pause) Let me blow you. I'll finish quickly, I promise. ");
          }
          text(' ');
          if (t.roll2 === 8) {
            text(
              "You're so evil, but I want you. I need you. At least the thing that comes out of that cock of yours. So… bastard… PLEASE, can I give you a blowjob? ",
            );
          }
          text(' ');
          if (t.roll2 === 9) {
            text("(Desperate sighs) I'll regret this… But I need your cum… Can I… please, blow you, good Sir?");
          }
          text(' ');
          if (t.roll2 === 10) {
            text(
              "(Fake smile) Hello… (Sighs) We both know what I need… So… What do you say? I'll blow your cock, and I'll finish quickly. I don’t want that thing in my mouth any longer than absolutely necessary. ",
            );
          }
          text(' ');
        }
        text(' ');
      } else {
        text(' ');
        if (t.willpower <= 9) {
          text('  ');
          if (t.roll2 === 1) {
            text('(Smiles) Hello, ');
            show(s.callname, '$callname');
            text('. Your ');
            show(t.callit, '_callit');
            text(' really needs another shot of that delicious cum of yours. May I?');
          }
          text(' ');
          if (t.roll2 === 2) {
            text('(Smiles) Hello, ');
            show(s.callname, '$callname');
            text('. May I… give you a blowjob? I think we both need it.');
          }
          text(' ');
          if (t.roll2 === 3) {
            text(
              'Hello, Sir. Are you… interested in a blowjob perhaps? I feel I need another fix and it would be an honor serving you with my mouth.',
            );
          }
          text(' ');
          if (t.roll2 === 4) {
            text('(Desperate voice) You… You need my mouth again, ');
            show(s.callname, '$callname');
            text("? It's more than ready to receive your delicious cum.");
          }
          text(' ');
          if (t.roll2 === 5) {
            text('(Desperate voice) May I… Give you a blowjob, ');
            show(s.callname, '$callname');
            text('? It would honor me.');
          }
          text(' ');
          if (t.roll2 === 6) {
            text(
              "Salutations, Master. (Hurried voice) I… think it's time to perform my oral duties. Shall we go to the bedroom?",
            );
          }
          text(' ');
          if (t.roll2 === 7) {
            text('I was just thinking about you, ');
            show(s.callname, '$callname');
            text(", and how it's time for me to perform my oral duties. Shall we go to the bedroom?");
          }
          text(' ');
          if (t.roll2 === 8) {
            text('Hello, ');
            show(s.callname, '$callname');
            text(
              '. I have a surprise for you. (Craving voice) A pair of lips ready to take your shaft. Shall we go to the bedroom?',
            );
          }
          text(' ');
          if (t.roll2 === 9) {
            text('Oh, ');
            show(s.callname, '$callname');
            text('. Just the man I wanted to see. Could we… Can I… give you a blowjob? I need your cum. Desperately.');
          }
          text(' ');
          if (t.roll2 === 10) {
            text('Oh, ');
            show(s.callname, '$callname');
            text('. Say… Could you do your ');
            show(t.callit, '_callit');
            text(' a favor? I need another fix of your delicious cum… (Begging eyes) Please?');
          }
          text(' ');
        } else {
          text('  ');
          if (t.roll2 === 1) {
            text(
              "(Desperate smile) Hello, Sir. How about… a blowjob? I could really need it myself. I'll make it good for you.",
            );
          }
          text(' ');
          if (t.roll2 === 2) {
            text(
              "(Long sigh) Just the man I wanted to see. (Desperate smile) This girl needs your cum… Please. (Tugs at your shirt) Let's go, into the bedroom. NOW!",
            );
          }
          text(' ');
          if (t.roll2 === 3) {
            text(
              '(Moves toward you and grabs your shirt) Hello, good Sir… (Smiles) Just the man I wanted. I need your cum, desperately. Follow me to the bedroom. Please?',
            );
          }
          text(' ');
          if (t.roll2 === 4) {
            text(
              "(Deep sigh) I'm desperate here. Please, can I give you a blowjob? I need your cum in my belly. I can't think straight.",
            );
          }
          text(' ');
          if (t.roll2 === 5) {
            text(
              "(Relieved sigh) There you are. I'm desperate. I need your cum. Please, follow me. To the bedroom. I'll give you the blowjob of the century.",
            );
          }
          text(' ');
          if (t.roll2 === 6) {
            text(
              "(Relived smile) Oh, hello. Hey… I think both of us want something. How about I… give you a blowjob? It'll be the best blowjob in your life, I promise.",
            );
          }
          text(' ');
          if (t.roll2 === 7) {
            text(
              "Ah… There you are, Sir. I… Think you know what I need. I can't get enough of that delicious cum of yours. I've dreamt about it all day, all night.",
            );
          }
          text(' ');
          if (t.roll2 === 8) {
            text(
              'Hey! There you are. Please, do me a favor. I need another shot of… that (looks down on your groin). Want to go to the bedroom? Right now, please?',
            );
          }
          text(' ');
          if (t.roll2 === 9) {
            text(
              '(Sighs deeply) Oh… I feel so sick… I need cum… I need your cum, daddy. Please, grant me that wish before I die.',
            );
          }
          text(' ');
          if (t.roll2 === 10) {
            text(
              "Aww, gods… I feel like I'm about to die here. I need your cum… Please, give it to me… That would make my day…",
            );
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
    });
    html('<br><br><strong>Semen addiction effect!</strong><br>');
    show(s.girlname, '$girlname');
    text(' is craving your cum right now. Persuading her to engage in oral sex receives a massive Chance bonus. ');
  }
  text('   ');
  if (t.genevent === 18) {
    text(' ');
    if (s.katsay1 === 1) {
      html(" You catch Kateryna in your hallway, where she's looking at some old family oil paintings.  <br><br>");
      el('strong', {}, () => {
        show(s.girlname, '$girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text('So this is Hansor ');
        show(s.pcLastName, '$pcLastName');
        text(
          "? The famous scientist. Our families connect in many ways, Sir. Throughout the course of history. I understand he was involved with the SWG somehow. As a security guard? He's a very handsome man.",
        );
      });
      html(
        '<br><br><strong>You:</strong> <em>' +
          "(Smile) Yes, that's him. You know, that painting was actually found by… Joseph, tucked away in a shed outside. It was half-ruined, but he had it restored and put up here. He cared a lot about family.</em>" +
          '<br><br><strong>Kateryna:</strong> <em>(Faint laugh) Sounds like a nicer version of Iryna. <br><br>' +
          " Anyway, now that I'm here, what exactly do you want me? How can I be of service? </em> ",
      );
    }
    text(' ');
    if (s.katsay1 === 2) {
      html(
        " <strong>You:</strong> <em>(Smile) Maybe you don't have to be of service all the time.</em><br><br>" +
          "<strong>Kateryna:</strong> <em>I don't understand? You don't want me to stay here?</em><br><br>" +
          '<strong>You:</strong> <em>' +
          "Don’t be silly. Of course I want that. But we can just be friends, Kateryna. And when we get the chance, we'll go see Raana together. The forests, the ruins all those places you've dreamed about. I know you want to get back out there as soon as possible. <br>" +
          '<br>' +
          " As long as you bring that bright spirit I came to know in Celior, I'll be happy. Of course, I wouldn't mind putting some of your expertise to good use as well.</em>" +
          '<br><br><strong>Kateryna:</strong> <em>' +
          "...(Smiles) You're so… wonderful. So, kind. I'm not used to this. Thank you, again, Sir.  <br><br>" +
          ' Anyway, I should go to my room and drop off my gear. See you soon… friend. </em><br><br>',
      );
      show(s.girlnames, '$girlnames');
      html(
        ' <strong>Respect (+2)</strong>, <strong>WILLPOWER (+2)</strong> and <strong>Affection (+3)</strong>' +
          ' toward you have increased! ',
      );
      s.respect += 2;
      text(' ');
      s.willpower += 2;
      text(' ');
      s.masterlove += 3;
      text(' ');
    }
    text(' ');
    if (s.katsay1 === 3) {
      html(
        ' <strong>You:</strong> <em>' +
          'What I want is an obedient servant who understands her duties and is ready to work for this household. Someone willing to get her hands dirty, break a sweat, and do what needs to be done without complaint. <br>' +
          '<br>' +
          " Your expertise will be useful, of course - but first and foremost, I expect discipline, loyalty and hard work. I demand that from everyone and I won't treat you differently.</em>" +
          '<br><br><strong>Kateryna:</strong> <em>' +
          '(Long pause) ...A servant? Well… I was raised to administer a house, I studied diplomacy, history... I was not exactly prepared for... scrubbing floors and carrying firewood. <br>' +
          '<br>' +
          " Still... if that is truly what you expect of me, I suppose I will have to adapt. Just don't expect me to enjoy being ordered around like a kitchen maid.</em>" +
          '<br><br><strong>You:</strong> <em>' +
          "We'll find a good place for you, don't worry, Kateryna. Now, go and get yourself installed and drop of your gear. I'll find you a position in the meantime. </em>" +
          '<br><br>',
      );
      show(s.girlnames, '$girlnames');
      html(' <strong>WILLPOWER (-2)</strong> and <strong>Affection (-4)</strong> toward you have decreased! ');
      s.willpower -= 2;
      text(' ');
      s.masterlove -= 4;
      text(' ');
    }
    text(' ');
    if (s.katsay1 === 4) {
      html(
        " You take a step forward and grab Kateryna's shoulder carefully but firmly. She stiffens slightly at the unexpected closeness. <br>" +
          '<br><strong>You:</strong> <em>' +
          "I think what happened between us in Celior was something special. And I don't intend to let it become some little episode we look back on years from now. <br>" +
          '<br>' +
          " I want you, Kateryna. I want your body. I want the complete package. That is why you're here. You will serve as my concubine, and if what grows between us becomes deeper than that... then I am willing to let it.</em>" +
          '<br><br><strong>Kateryna:</strong> ',
      );
      el('em', {}, () => {
        text("(Blushes) I… I don't think I'm… really prepared for that, Sir. I'm still a virgin");
        if (s.masterage >= 38) {
          text(" - and you're twice my age! I thought of you like a father or older brother. Not… Not like that.");
        } else {
          text(" and… eh, I've never even kissed another man except you.");
        }
        html(
          '<br><br>' +
            " So, with all respect, I don't think I can offer what you want right now. Ooh… I didn't expect this when I came here a couple of days ago. <br>" +
            '<br> (Long, awkward silence) I should… install myself in my room. ',
        );
      });
      html(
        '<br><br><strong>You:</strong> <em>' +
          "(Smile) Don't worry. You will, eventually, enjoy my company. Trust me. Now, go. I will call on you later.</em>" +
          '<br><br>',
      );
      show(s.girlnames, '$girlnames');
      html(
        ' <strong>WILLPOWER (-4)</strong> and <strong>Affection (-6)</strong> toward you have decreased! <br>' +
          '<br> Her <strong>Anger (+3)</strong> has also increased! ',
      );
      s.scarefactor += 3;
      text(' ');
      s.willpower -= 4;
      text(' ');
      s.masterlove -= 6;
      text(' ');
    }
    text(' ');
  }
  text('   ');
  if (t.genevent === 19) {
    html(
      ' You encounter Stacey in the hallway, carrying a thick bundle of notes under one arm. <br><br>' +
        '<strong>Stacey:</strong> ',
    );
    el('em', {}, () => {
      text('There you are');
      if (t.npc.willpower <= 14) {
        text(', ');
        show(s.callname, '$callname');
      }
      html(
        ". (Smiles) I've finished the translations from the Gallery. Well... as much of them as I think anyone can finish without spending another ten years staring at those walls. <br>" +
          '<br>' +
          " Anyway… They're extraordinary. I mean that. Whatever I expected to find in those inscriptions, it wasn't this. There are names, dates, entire stretches of history... things that could change what we know about Raana. <br>" +
          '<br>' +
          " We should talk somewhere private. Your office, perhaps? Trust me, you'll want to sit down for this. And maybe have something strong to drink. ",
      );
      if (s.daycount <= 160) {
        text("I know it's still early, but… we're gonna need it.");
      }
    });
    text(' ');
  }
  text('   ');
  if (t.genevent === 20) {
    text(' ');
    if (s.junosay1 === 1) {
      html(
        ' You find Juno Rowena standing near one of the windows in the main hallway, looking out over the surrounding streets. The young tribalist seems a little out of place in her new home. <br>' +
          '<br> She turns as you approach, offering a cautious but friendly smile. <br><br><strong>' +
          'Juno:</strong> <em>' +
          "Oh, hey! I was just looking around. This house is... well, it's a lot bigger than anything we had back home. You could fit an entire New Eden-village in here.</em>" +
          '<br><br><em>' +
          "Anyway… I've been meaning to ask you something. What exactly am I supposed to do around here? I mean, chores and stuff? Back in New Eden, everyone had their part. Gathering wood, cooking, tending the animals, fixing things... You didn't just sit around waiting for someone to tell you what to do. And my uncle kept me at work too with his business. I can do basically anything you ask of me.</em>" +
          ' ',
      );
    }
    text(' ');
    if (s.junosay1 === 2) {
      html(
        ' <strong>You:</strong> <em>' +
          "(Smile) First of all, Juno, I want you to understand something. We're friends, alright? I didn't rescue you from those raiders just to make your life miserable somewhere else.</em>" +
          '<br><br> Juno looks up at you, her expression shifting from curiosity to surprise. <br><br><strong>' +
          'You:</strong> <em>' +
          "You'll be treated well here. You'll have food, a proper place to sleep and people you can rely on. I'll probably ask you to help out with things from time to time, but I don't expect you to spend every waking hour working. I want you to feel at home.</em>" +
          '<br><br><strong>Juno:</strong> <em>' +
          "(Smiles) By the spirits, that's good to hear! I was getting worried I'd have to spend the rest of my life polishing floors or carrying water for some rich city folk.</em>" +
          '<br><br> She steps closer and gives your arm an enthusiastic squeeze. <br><br><strong>Juno:</strong>' +
          ' <em>' +
          "Thanks. For everything, I mean. First you saved my skin, and now you're giving me a place where I don't have to watch my back every five minutes. That's... that's a lot.</em>" +
          '<br><br>',
      );
      show(s.girlnames, '$girlnames');
      html(
        ' <strong>Respect (+4)</strong>, <strong>WILLPOWER (+2)</strong> and <strong>Affection (+6)</strong>' +
          ' toward you have increased! ',
      );
      s.respect += 4;
      text(' ');
      s.willpower += 2;
      text(' ');
      s.masterlove += 6;
      text(' ');
    }
    text(' ');
    if (s.junosay1 === 3) {
      html(
        ' <strong>You:</strong> <em>' +
          "What I expect, Juno, is an obedient servant. Someone who follows instructions, does her chores and understands that this household has rules. You'll be given work, and I expect you to do it properly and without arguing. Not complying will be punished.</em>" +
          '<br><br>' +
          " Juno's smile slowly disappears. She straightens her back, suddenly looking much less comfortable. <br>" +
          '<br><strong>Juno:</strong> <em>' +
          "Oh. Right. So... that's how it's gonna be. (Long pause, sighs) Back in New Eden, we all worked together. Even the elders got their hands dirty when there was something that needed doing. Nobody really had servants. Not like you city people do, anyway.</em>" +
          '<br><br><strong>You:</strong> <em>' +
          "Things work differently here. I saved you from those raiders, and I'm offering you safety, food and a place to live. In return, I expect you to follow my orders and contribute to the household.</em>" +
          '<br><br> Juno presses her lips together, considering your words. <br><br><strong>Juno:</strong> <em>' +
          "(Quietly) Yeah... I remember what you did. Those bastards would've dragged me off to who-knows-where if you hadn't shown up. I'm not forgetting that. <br>" +
          '<br>' +
          " Alright. I'll do what you ask. I'm not afraid of hard work and I know I owe you more than a simple thank-you. Just... don't expect me to know all your fancy household rules straight away, okay? I'm a tribal girl, not some trained city servant.</em>" +
          '<br><br><strong>You:</strong> <em>' +
          "You'll learn. For now, get yourself settled. I'll find some suitable duties for you.</em><br><br>",
      );
      show(s.girlnames, '$girlnames');
      html(' <strong>WILLPOWER (-2)</strong> and <strong>Affection (-1)</strong> toward you have decreased! ');
      s.willpower -= 2;
      text(' ');
      s.masterlove -= 1;
      text(' ');
    }
    text(' ');
    if (s.junosay1 === 4) {
      html(
        ' <strong>You:</strong> <em>' +
          "I've decided what your role in this household will be, Juno. You'll serve me, help with whatever work needs doing, and share my bed when I want or demand company. I want you as both my servant and my concubine.</em>" +
          "<br><br> Juno stares at you. For a moment, she seems unsure whether she's heard you correctly. <br>" +
          '<br><strong>Juno:</strong> <em>Your... what?</em><br><br><strong>You:</strong> <em>' +
          "My concubine. You'll have a comfortable life here, and I'll make sure you're provided for. But I expect you to understand what that arrangement means. Comply, offer me your body, and you might even learn to enjoy it one day. </em>" +
          '<br><br>' +
          ' Her face hardens. The friendly, slightly awkward young woman from a moment ago is gone, replaced by someone who looks almost ready to flee. <br>' +
          '<br><strong>Juno:</strong> <em>' +
          'Hold on. You mean... you want me to sleep with you? Because you saved me?</em><br><br>' +
          ' She takes a step backward, shaking her head. <br><br><strong>Juno:</strong> <em>' +
          "No. No, that's not what I thought this was! You pulled me out of those raiders' hands! I thought you were helping me because you were a decent man, not because you wanted to... Do the same things they wanted…</em>" +
          '<br><br><strong>You:</strong> <em>' +
          "(Smile) You're misunderstanding me, Juno. I'm offering you a secure future. You won't have to worry about raiders, hunger or sleeping in the wilderness. You'll be well looked after. As long as you spread your legs, open your mouth on command and walk around in whatever I feel suits you for the day.</em>" +
          '<br><br><strong>Juno:</strong> <em>' +
          "(Bitter laugh) Well looked after? Is that what you call it? Alright… I've heard you. We'll see how things… develop around here. Bye, for now.</em>" +
          '<br><br>',
      );
      show(s.girlnames, '$girlnames');
      html(
        ' <strong>WILLPOWER (-5)</strong> and <strong>Affection (-10)</strong>' +
          ' toward you have decreased! <br><br> Her <strong>Anger (+5)</strong> has also increased! ',
      );
      s.scarefactor += 5;
      text(' ');
      s.willpower -= 5;
      text(' ');
      s.masterlove -= 10;
      text(' ');
    }
    text(' ');
  }
  text('   ');
  if (t.genevent === 21) {
    text(' ');
    if (s.rosenasay === 1) {
      text(' You find ');
      show(t.girlname, '_girlname');
      html(
        ' sitting alone in a quiet corner of the household. She looks exhausted, with dark circles beneath her eyes and a distant, miserable expression. <br>' +
          '<br> She glances up as you approach, visibly uneasy. <br><br>',
      );
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text('Oh... Hello, ');
        show(s.callname, '$callname');
        text('.');
      });
      html(
        '<br><br>' +
          " She rises to her feet, straightens her back and spreads her legs slightly apart. The movement seems almost automatic, making it obvious that she's been trained to assume this position. <br>" +
          '<br> She looks at you cautiously: <br><br><em>' +
          'Sorry for addressing you directly… Master. But… What... What do you expect me to do here? I can work. I just need some rest first. Please. I can barely stand.</em>' +
          ' ',
      );
    }
    text(' ');
    if (s.rosenasay === 2) {
      html(' <strong>You:</strong> ');
      el('em', {}, () => {
        text("You'll be treated well here, ");
        show(t.girlname, '_girlname');
        text(
          ". As a friend and a respected member of this household. I'll give you all the time you need to recover. I understand that living under Mr. Bohrmann's cruelty must have been terrible.",
        );
      });
      html('<br><br>');
      show(t.girlname, '_girlname');
      html(' looks up, studying your face as though searching for some hidden meaning. <br><br>');
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      html(
        ' <em>You... mean that?</em><br><br><strong>You:</strong> <em>' +
          "Of course. You'll have food, a comfortable bed and time to recover. I might ask you to help around the house, but nothing unreasonable.</em>" +
          '<br><br>' +
          ' She lowers her head, shoulders relaxing slightly, while still maintaining her submissive pose. <br>' +
          '<br>',
      );
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text('Thank you, ');
        show(s.callname, '$callname');
        text(". I... I hope you're telling the truth. I'm sorry. It's just hard to trust anyone right now.");
      });
      html('<br><br><strong>You:</strong> ');
      el('em', {}, () => {
        text('(Smile) Now go get some rest,');
        if (s.masterage >= 45) {
          text(' young lady');
        } else {
          text('Rosena… was it?');
        }
        text(" We'll talk tomorrow.");
      });
      html('<br><br>');
      show(s.girlnames, '$girlnames');
      html(
        ' <strong>Respect (+3)</strong>, <strong>WILLPOWER (+2)</strong> and <strong>Affection (+10)</strong>' +
          ' toward you have increased! ',
      );
      s.respect += 3;
      text(' ');
      s.willpower += 2;
      text(' ');
      s.masterlove += 10;
      text(' ');
    }
    text(' ');
    if (s.rosenasay === 3) {
      html(' <strong>You:</strong> ');
      el('em', {}, () => {
        text('I expect an obedient servant, ');
        show(t.girlname, '_girlname');
        text(
          ". You'll perform your chores, follow my instructions and respect the household rules. Disobedience will be punished. But I understand you know how to follow such rules. Mr. Bohrmann was a menace, but at least he gave me a formidable slave. I will not treat you as badly as he did, but it would be foolish of you not to expect to be put to work.",
        );
      });
      html('<br><br> She nods slowly, avoiding your eyes. <br><br>');
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      html(" <em>That's... That's perfectly fine…</em><br><br> An uncomfortable silence follows. <br><br>");
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text("I'll do my best, ");
        show(s.callname, '$callname');
        text('. Please... Just give me a little time to recover.');
      });
      html(
        '<br><br><strong>You:</strong> <em>' +
          "I'll give you one day. That's enough. You got a young body and will recover quickly. I'll arrange your sleeping quarters immediately. </em>" +
          '<br><br>',
      );
      show(s.girlnames, '$girlnames');
      html(' <strong>WILLPOWER (-3)</strong> and <strong>Affection (-2)</strong> toward you have decreased! ');
      s.willpower -= 3;
      text(' ');
      s.masterlove -= 2;
      text(' ');
    }
    text(' ');
    if (s.rosenasay === 4) {
      html(' <strong>You:</strong> ');
      el('em', {}, () => {
        text("If you're hoping to return to some ordinary, carefree life, you'd better forget about that right now, ");
        show(t.girlname, '_girlname');
        text(
          ". You'll be serving me here, just as you served Mr. Bohrmann. I expect obedience, hard work and complete respect for my authority. You will also offer yourself sexually whenever I ask for you. (Short pause) As long as you follow my rules and do what's expected of you, we won't have any problems other than the cost of anal and vaginal ointments.",
        );
      });
      html('<br><br>');
      show(t.girlname, '_girlname');
      html(" goes completely still. For several seconds, she doesn't respond. <br><br>");
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      html(
        ' <em>Oh...</em><br><br> She lowers her eyes, her hands trembling slightly. <br><br><strong>' +
          'You:</strong> <em>' +
          "I hope you understand? Do I have to repeat myself? Where's your tongue? It's not wrapped around Mr. Bohrmann's cock anymore. You'll be provided with food, shelter and protection from raiders. In return, I expect obedience in all matters, including the bedroom.</em>" +
          '<br><br>',
      );
      show(t.girlname, '_girlname');
      html(' gives a faint, defeated nod. <br><br>');
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text('Yes, ');
        show(s.callname, '$callname');
        text('... I understand. May I please go and rest now?');
      });
      html('<br><br> She looks away, apparently too exhausted to say anything more. <br><br>');
      show(s.girlnames, '$girlnames');
      html(
        ' <strong>Happiness (-5)</strong>, <strong>WILLPOWER (-5)</strong> and <strong>' +
          'Affection (-10)</strong> toward you have decreased! ',
      );
      s.happiness -= 5;
      text(' ');
      s.willpower -= 5;
      text(' ');
      s.masterlove -= 10;
      text(' ');
    }
    text(' ');
  }
  text('   ');
  if (t.genevent === 22) {
    text(' ');
    t.intimg = 1;
    text(' ');
    if (s.maesay1 === 1) {
      html(
        ' You find Mae outside in the yard, leaning against a wall with her arms crossed. Despite having lost her crew, her freedom, and nearly everything she owns, the girl seems remarkably unconcerned about her situation. <br>' +
          '<br> She notices you approaching and straightens up, flashing you a cocky smile. <br><br><strong>' +
          'Mae:</strong> <em>' +
          'Well, well. Here comes the big hero himself. Come to gloat some more? Or are you finally going to tell me what the fuck you intend to do with me?</em>' +
          '<br><br><strong>You:</strong> <em>' +
          "Haven't decided yet. You've caused quite a bit of trouble, Mae.</em><br><br><strong>Mae:</strong>" +
          ' <em>' +
          "(Smirks) Oh, come on. Don't tell me you're still upset about that little misunderstanding. No hard feelings, right?</em>" +
          ' ',
      );
      if ((s.npc.av26.state >= 1 && s.npc.av26.busy === 0) || s.npc.av26.dayblock === 999) {
        t.intimg = 2;
        html(
          '<br><br>' +
            " Ansel is also present, and his expression immediately darkens when he hears Mae's comment. <br><br>" +
            '<strong>Ansel:</strong> <em>You lying little bitch. Comfortable, are we?</em><br><br><strong>' +
            'Mae:</strong> <em>' +
            "(Grins) Ansel! Sweetheart! No offence, but I'm not interested anymore, okay? No hard feelings?</em>" +
            '<br><br><strong>Ansel:</strong> <em>' +
            "Interested? Oh, we're far from finished. You left me looking like the biggest fucking idiot in Ikaanos!</em>" +
            "<br><br><strong>Mae:</strong> <em>Aww, don't be like that. We had some good times, didn't we?</em>" +
            '<br><br><strong>Ansel:</strong> <em>Good times?! You told me you loved me!</em><br><br><strong>' +
            "Mae:</strong> <em>(Laughs) And you believed me! That's the funny part!</em><br><br>" +
            ' Ansel takes an angry step toward her, but stops himself. <br><br><strong>Ansel:</strong> <em>' +
            "(Turns toward you) Brother, listen. You took out her entire fucking crew. You brought her here. Now don't go soft on me! Make her a Floor crawler. That's what she deserves! Working out the rest of her life on all fours, taking our cocks deep down her sorry, little throat.</em>" +
            '<br><br><strong>Mae:</strong> <em>' +
            "A Floor crawler? (Snorts) Oh, Ansel. Still letting that shiny, little head of yours do all the thinking? (Smiles and points toward her pussy and belly) You'll never have the privilege of touching this body again, baldie.</em>" +
            '<br><br><strong>Ansel:</strong> <em>' +
            "(Blushes and rubs the top of his head) Keep laughing, Mae. We'll see how fucking funny you think it is when you're getting stuffed by cocks all day.</em>" +
            '<br><br> Mae rolls her eyes and turns her attention back to you. <br><br><strong>Mae:</strong> <em>' +
            "So, boss. What's the verdict? You gonna hang me, sell me, or put me to work? Because standing around listening to this bullshit is getting pretty boring.</em>" +
            ' ',
        );
      } else {
        html(
          '<br><br> Mae gives you a cocky smile before continuing:  <br><br><em>' +
            "You're holding me on a string here, boss. What's the verdict? You gonna hang me, sell me, or put me to work? I'm getting a bit bored.</em>" +
            ' ',
        );
      }
      text(' ');
    }
    text(' ');
    if (s.maesay1 === 2) {
      html(
        ' <strong>You:</strong> <em>' +
          "I'm willing to give you a clean slate, Mae. Your past stays in the past. You can start over here, provided you behave yourself. You'll still be considered a slave, but I won't hold your previous actions against you.</em>" +
          '<br><br> Mae raises an eyebrow, apparently surprised by your generosity. <br><br><strong>' +
          'Mae:</strong> <em>' +
          "Wait. Seriously? After all that trouble I caused you? (Laughs) Damn, you're either the nicest bastard I've ever met or the stupidest.</em>" +
          '<br><br> She pushes herself away from the wall and gives you a playful salute. <br><br><strong>' +
          'Mae:</strong> <em>' +
          "All right, boss. Clean slate it is. Can't promise I'll turn into some sweet little housewife overnight, though. But treat me right, and I might just return the favor.</em>" +
          ' ',
      );
      if ((s.npc.av26.state >= 1 && s.npc.av26.busy === 0) || s.npc.av26.dayblock === 999) {
        t.intimg = 2;
        html(
          '<br><br><strong>Ansel:</strong> <em>What?! Brother, are you out of your fucking mind?!</em><br><br>' +
            ' He stares at you in disbelief and continues with an almost pleading voice: <br><br><em>' +
            "She played me like a damn fiddle! Stole everything I had! And you're just gonna forgive her? What the fuck, man?!</em>" +
            '<br><br><strong>Mae:</strong> <em>' +
            "(Smirks) Aww. Don't be jealous, sweetheart. That's what a cute face does to men.</em><br><br>" +
            '<strong>Ansel:</strong> <em>Shut the fuck up, Mae!</em><br><br>' +
            ' Ansel shakes his head and storms toward the house, muttering angrily to himself. <br><br>' +
            " Ansel's <strong>Affection (-5)</strong> and <strong>Respect (-5)</strong>" +
            ' toward you have decreased! ',
        );
        s.npc.av26.masterlove -= 5;
        text(' ');
        s.npc.av26.respect -= 5;
        text(' ');
      }
      html(
        "<br><br> Mae's <strong>Affection (+4)</strong> and <strong>Respect (+2)</strong>" +
          ' toward you have increased! ',
      );
      s.masterlove += 4;
      text(' ');
      s.respect += 2;
      text(' ');
      s.scarefactor = 0;
      text(' ');
    }
    text(' ');
    if (s.maesay1 === 3) {
      html(
        ' <strong>You:</strong> <em>' +
          "You're going to be an obedient slave-servant in this household, Mae. I don't expect it to be easy, considering your attitude, but we'll see how things turn out. I promise you that you will feel sorry for all the trouble you caused me and my friend.</em>" +
          '<br><br> Mae gives you a long, amused look before breaking into a grin. <br><br><strong>' +
          'Mae:</strong> <em>' +
          "Obedient? Me? (Laughs) Oh, you're in for a treat, boss. I've escaped from locked cells, guarded camps and some very pissed-off men who thought they owned me.</em>" +
          '<br><br> She leans forward slightly, lowering her voice. <br><br><strong>Mae:</strong> <em>' +
          "I'm a damn good escape artist. Just so you know what you're dealing with.</em><br><br><strong>" +
          "You:</strong> <em>(Grins) Then I suppose I'll have to make sure you don't get the opportunity.</em>" +
          '<br><br><strong>Mae:</strong> <em>(Winks) You can certainly try.</em> ',
      );
      if ((s.npc.av26.state >= 1 && s.npc.av26.busy === 0) || s.npc.av26.dayblock === 999) {
        t.intimg = 2;
        html(
          '<br><br><strong>Ansel:</strong> <em>' +
            'Hmph. Servant, huh? Well, better than letting her walk away, I guess.</em><br><br><strong>' +
            'Mae:</strong> <em>Aw, come on, Ansel. You know you still love me.</em><br><br><strong>' +
            'Ansel:</strong> <em>' +
            "Yeah, yeah. Go love a fucking broom, Mae. You've got floors to clean, and a floor to crawl, eventually.</em>" +
            '<br><br> Mae laughs, apparently enjoying every second of his frustration. ',
        );
      }
      text(' ');
    }
    text(' ');
    if (s.maesay1 === 4) {
      text(" You step closer to Mae, bending down slightly to meet her gaze. She can't be taller than ");
      if (s.measure === 1) {
        text('152 centimeters');
      } else {
        text('5 feet');
      }
      html(', which might explain why she makes up for her lack of height with so much cockiness. <br><br>');
      t.intimg = 3;
      html('<strong>You:</strong> ');
      el('em', {}, () => {
        text(
          "(Laughs) You little brat. You will serve as a Floor crawler until the end of your days, Mae. The lowest rank of slave in my household. You'll offer your mind and body to House ",
        );
        show(s.pcLastName, '$pcLastName');
        text(', and obey every command spoken to you.');
      });
      html(
        "<br><br> For the first time since your arrival, Mae's confident smile falters. <br><br><strong>" +
          'Mae:</strong> ',
      );
      el('em', {}, () => {
        text("A... Floor crawler? You're fucking kidding me, right? ");
        if (s.maecum === true) {
          text(
            "Don't think I'm an obedient slut just because I gave you a blowjob in that Marston shack. It was a one-time thing.",
          );
        } else {
          text("I'm not gonna walk around here offering blowjobs.");
        }
        text(' Fuck off, okay?');
      });
      html(
        '<br><br><strong>You:</strong> <em>' +
          'Oh… You will start at the very bottom, and most likely remain there, forgetting the feeling of having clothes on your young body, while stretching your scrawny ass out, offering your holes to anyone who wants you.</em>' +
          '<br><br>' +
          ' Mae looks away, swallowing nervously. She quickly recovers, however, and manages another crooked smile. <br>' +
          '<br><strong>Mae:</strong> <em>' +
          "Well, shit. Guess I should've robbed guys with a better sense of humor.</em><br><br>" +
          ' She folds her arms, trying to conceal her growing unease. <br><br><strong>Mae:</strong> <em>' +
          "We'll see how things go, alright? Your ugly mouth might say one thing – if that actually happens is an entirely different story, though.</em>" +
          ' ',
      );
      if ((s.npc.av26.state >= 1 && s.npc.av26.busy === 0) || s.npc.av26.dayblock === 999) {
        html('<br><br>');
        t.intimg = 4;
        html(
          ' Ansel bursts into laughter, clapping his hands together. <br><br><strong>Ansel:</strong> <em>' +
            "HA! Now THAT'S what I'm talking about, brother! Fucking beautiful! I'm gonna enjoy fucking this girl every fucking night from now on.</em>" +
            '<br><br><strong>Mae:</strong> <em>(Shivering voice) Oh, piss off, Ansel. Try me.</em><br><br>' +
            '<strong>Ansel:</strong> <em>' +
            "What's that, sweetheart? Can't hear you from all the way down there!</em><br><br><strong>" +
            'Mae:</strong> <em>' +
            "Keep talking, big boy. (Shivering smile) O… O… One day you're gonna wake up without a dick. I promise.</em>" +
            '<br><br><strong>Ansel:</strong> <em>' +
            "(Laughs) There's my girl! Still a nasty little piece of work! But I can hear the fear in your voice. Don't worry, you'll get used to it. And eventually start to like it. </em>" +
            '<br><br> Ansel turns toward you, grinning broadly: <br><br><em>' +
            'Brother, I owe you one. Seriously. After all that shit she put me through... This feels fucking good.</em>' +
            "<br><br> Ansel's <strong>Affection (+8)</strong> and <strong>Respect (+6)</strong>" +
            ' toward you have increased! ',
        );
        s.npc.av26.masterlove += 8;
        text(' ');
        s.npc.av26.respect += 6;
        text(' ');
      }
      html(
        "<br><br> Mae's <strong>Anger (+2)</strong> and <strong>Affection (-4)</strong>" +
          ' toward you have been modified! <br><br> Her <strong>WILLPOWER (-4)</strong> has also decreased! ',
      );
      s.masterlove -= 4;
      text(' ');
      s.willpower -= 4;
      text(' ');
      s.scarefactor += 2;
      text(' ');
    }
    text(' ');
  }
}
