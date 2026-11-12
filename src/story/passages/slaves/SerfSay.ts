// Migrated from Twine passage "SerfSay" (tags: nobr).
import { el, html, random, s, show, t, text } from '../../api';

export const meta = { name: 'SerfSay', tags: ['nobr'] };

export default function p_SerfSay() {
  if (t.noname !== true) {
    text(' ');
    el('strong', {}, () => {
      show(t.npc.girlname, '_npc.girlname');
      text(':');
    });
    text('  ');
  }
  text(' ');
  t.ranney = random(1, 4);
  text('  ');
  if (t.npc.devotion >= 80 && t.npc.traitrel === 5) {
    t.devo = true;
  }
  text(' ');
  if (t.serfdia === 1) {
    text('  ');
    el('em', {}, () => {
      text(' ');
      if (s.serfsay === 1) {
        if (t.npc.girlid === 18) {
          text("Hey, Hassi. What's up?");
        } else {
          text('Good morning (yawn).');
        }
      }
      text(' ');
      if (s.serfsay === 2) {
        if (t.npc.girlid === 18) {
          text("Yeah, Tuwa? Can't you see I'm busy?");
        } else {
          text('Oh, sorry, where was I? Good morning, Sir.');
        }
      }
      text(' ');
      if (s.serfsay === 3) {
        text('Ah, good morning to you, ');
        if (t.npc.girlid === 18) {
          text('Tuwa');
        } else {
          text('Sir');
        }
        text('! I should be ready in an hour or so.');
      }
      text(' ');
      if (s.serfsay === 4) {
        if (t.npc.sex === 0) {
          text("Oh, hello, Mast… Sir. I'm not feeling very well today so I thought I'd take it easy.");
        } else {
          text("Yeah? Let me just get my morning coffee and I'll be ready.");
        }
      }
      text(' ');
      if (s.serfsay >= 5) {
        text('Yeah, what is it?');
      }
      text(' ');
    });
    text(' ');
  }
  text(' ');
  if (t.serfdia === 2) {
    text('  ');
    el('em', {}, () => {
      text(' ');
      if (t.npc.age <= 15) {
        text(' ');
        if (s.serfsay === 1) {
          text('Yeah?');
        }
        text(' ');
        if (s.serfsay === 2) {
          text('Oh, hello. You startled me, ');
          if (t.npc.girlid === 18) {
            text('Tuwa');
          } else {
            text('Sir');
          }
          text('.');
        }
        text(' ');
        if (s.serfsay === 3) {
          text("I'm almost finished here (smile).");
        }
        text(' ');
        if (s.serfsay >= 4) {
          text('Hello, you!');
        }
        text(' ');
      } else if (t.npc.girlid === 42) {
        text(' ');
        if (s.serfsay === 1) {
          if (s.npc.av1.bondage >= 1) {
            text('Hey. Have you seen Lovisa this morning?');
          } else {
            text("Hello, Sir. I might head out to Marston Swamps later today if it's okay?");
          }
        }
        text(' ');
        if (s.serfsay === 2) {
          text("If you're heading out to the woods later today, please include me, Sir.");
        }
        text(' ');
        if (s.serfsay === 3) {
          if (s.npc.av1.happiness <= 14 && t.npc.masterlove >= 40) {
            text("Hey. We need to do something about Lovisa. She's looking terribly depressed.");
          } else {
            text('Hello, Mr. R… Mr. ');
            show(s.pcLastName, '$pcLastName');
            text('. Sleep okay?');
          }
        }
        text(' ');
        if (s.serfsay >= 4) {
          text('Good morning, Sir. ');
          if (t.npc.masterlove >= 40) {
            text('I hope you slept well.');
          }
        }
        text(' ');
      } else {
        text(' ');
        if (s.serfsay === 1) {
          text("Oh, hello, Sir. What's happening today?");
        }
        text(' ');
        if (s.serfsay === 2) {
          text('Good morning, Sir (smile).');
        }
        text(' ');
        if (s.serfsay === 3) {
          text('Oh, Good morning, ');
          show(t.npc.callname, '_npc.callname');
          text('. Anything interesting happening today?');
        }
        text(' ');
        if (s.serfsay === 4) {
          if (t.npc.girlid === 1 || t.npc.girlid === 7) {
            text("Living like this is pretty good. I'll get used to it.");
          } else {
            text("Hello, Sir. What's up?");
          }
        }
        text(' ');
        if (s.serfsay >= 5) {
          text('Good morning, Mr. ');
          show(s.pcLastName, '$pcLastName');
          text(". I'm almost finished here.");
        }
        text(' ');
      }
      text(' ');
    });
    text(' ');
  }
  text(' ');
  if (t.serfdia === 3) {
    text('  ');
    el('em', {}, () => {
      text(' ');
      if (t.npc.age <= 14) {
        text(' Hello, ');
        if (t.npc.girlid === 18) {
          text('Tuwa');
        } else {
          text('Master');
        }
        text("! Hope it's a fine morning for you (smile). ");
      } else {
        text(' ');
        if (s.serfsay === 1) {
          text('Good morning, Sir (smile). Have you enjoyed your coffee yet?');
        }
        text(' ');
        if (s.serfsay === 2) {
          text(
            'Nothing gets the tired man outta your head better than a good session of healthy work. How are you doing?',
          );
        }
        text(' ');
        if (s.serfsay === 3) {
          text("Oh, hello. I just had to do this. Sorry, it's been bugging me for days.");
        }
        text(' ');
        if (s.serfsay >= 4) {
          text('Good morning, Sir (nod). ');
        }
        text(' ');
      }
      text(' ');
    });
    text(' ');
  }
  text(' ');
  if (t.serfdia === 4) {
    text('  ');
    el('em', {}, () => {
      text(' ');
      if (s.serfsay === 1) {
        if (t.npc.age >= 18) {
          text('Oh, fuck. My back hurts.');
        } else {
          text('Hello. (nod)');
        }
      }
      text(' ');
      if (s.serfsay === 2) {
        text("Oh, sorry. There's something wrong with my stomach.");
      }
      text(' ');
      if (s.serfsay === 3) {
        text('Hello! Got anything planned? ');
        if (t.npc.girlid === 31) {
          text('Maybe we could go visit my daddy?');
        }
        text(' ');
      }
      text(' ');
      if (s.serfsay >= 4) {
        text("Hey, hey! What's up? ");
        if (t.npc.girlid === 31) {
          text("You wanna go fishin' with me?");
        }
        text(' ');
      }
      text(' ');
    });
    text(' ');
  }
  text(' ');
  if (t.serfdia === 5) {
    text('  ');
    el('em', {}, () => {
      text(' ');
      if (t.npc.willpower <= 4) {
        text(' ');
        if (s.serfsay === 1) {
          text('Hello, ');
          show(t.npc.callname, '_npc.callname');
          text(". Hope you're having a fine day.");
        }
        text(' ');
        if (s.serfsay === 2) {
          text('Master (polite bow). Hope everything is fine with you. ');
        }
        text(' ');
        if (s.serfsay === 3) {
          text("Greetings, Sir. I'm at your service.");
        }
        text(' ');
        if (s.serfsay >= 4) {
          text('All love and success to you, Sir. How may I be of assistance?');
        }
        text(' ');
      } else {
        text(' ');
        if (s.serfsay === 1) {
          text('Hey Sir. ');
        }
        text(' ');
        if (s.serfsay === 2) {
          text('Good day, Sir.');
        }
        text(' ');
        if (s.serfsay === 3) {
          text('Nice to bump into you, Sir. How can I help?');
        }
        text(' ');
        if (s.serfsay >= 4) {
          text('Oh. Hello, Sir. You need me for something?');
        }
        text(' ');
      }
      text(' ');
    });
    text(' ');
  }
  text(' ');
  if (t.serfdia === 6) {
    text('  ');
    el('em', {}, () => {
      text(' ');
      if (t.dia === true) {
        text(' ');
        if (s.serfsay === 1) {
          text('Look at this piece of trash, Sir. Better replace it.');
        }
        text(' ');
        if (s.serfsay === 2) {
          text('It was leaking. Sorry if it took so long replacing it.');
        }
        text(' ');
        if (s.serfsay === 3) {
          text("This one has to go. It's beyond repair. I'll fix a new one.");
        }
        text(' ');
        if (s.serfsay >= 4) {
          text('Hey, Sir. Oh. Look at all this mess.');
        }
        text(' ');
      } else {
        text(' ');
        if (s.serfsay === 1) {
          text('Oh, Sir. Hello.');
        }
        text(' ');
        if (s.serfsay === 2) {
          text('Ah. Sir. You need my assistance?');
        }
        text(' ');
        if (s.serfsay === 3) {
          text('Hello, Master (nod).');
        }
        text(' ');
        if (s.serfsay >= 4) {
          text('Ah. There we go. You need me for something?');
        }
        text(' ');
      }
      text(' ');
    });
    text(' ');
  }
  text(' ');
  if (t.serfdia === 7) {
    text('  ');
    el('em', {}, () => {
      text(' ');
      if (t.npc.girlid === 30) {
        text(' ');
        if (s.serfsay === 1) {
          text("Hey, bro! What's up?");
        }
        text(' ');
        if (s.serfsay === 2) {
          text('Yo my Man ');
          show(s.pcFirstName, '$pcFirstName');
          text(". What's goin' on? ");
          if (t.npc.dayblock === 19) {
            text(
              "I'm walkin' around here thinking about the best ways to train slaves. Since it's my pro, yo. I'm not lazin'.",
            );
          }
        }
        text(' ');
        if (s.serfsay === 3) {
          text("Yo! What's up, oldie?");
        }
        text(' ');
        if (s.serfsay >= 4) {
          text("Hey, my man! What's kickin' yo? ");
          if (t.npc.dayblock !== 19) {
            text("If you need my help trainin' slaves, just say the word, bro.");
          }
        }
        text(' ');
      }
      text(' ');
      if (t.npc.girlid === 29) {
        text(' ');
        if (s.serfsay === 1) {
          text(
            "Hello, good Sir. I'm so lonely here I'm starting to get nervous. Hehe. Oh, by the way, I almost fell of the walls this morning while sipping my coffee. You really need to get some railings installed.",
          );
        }
        text(' ');
        if (s.serfsay === 2) {
          text('Oh, ');
          show(s.pcFirstName, '$pcFirstName');
          text('. Anything going on? Need this old geezer for something?');
        }
        text(' ');
        if (s.serfsay === 3) {
          text(
            "Hey, boss. Anything clicking today? I'm always ready. These old legs still have a few miles left in them (chuckle).",
          );
        }
        text(' ');
        if (s.serfsay >= 4) {
          text('Oh, I didn’t see ya coming. I should check my ears. ');
        }
        text(' ');
      }
      text(' ');
      if (t.npc.girlid !== 30 && t.npc.girlid !== 29) {
        text(' ');
        if (s.serfsay === 1) {
          text('Hello, Sir.');
        }
        text(' ');
        if (s.serfsay === 2) {
          text("Oh. Hello. Was just about… What's up?");
        }
        text(' ');
        if (s.serfsay === 3) {
          text("Oh, you caught me. Hey. What's going on?");
        }
        text(' ');
        if (s.serfsay >= 4) {
          text('Hello, Mr. ');
          show(s.pcLastName, '$pcLastName');
          text('.');
        }
        text(' ');
      }
      text(' ');
    });
    text(' ');
  }
  text(' ');
  if (t.serfdia === 8 && t.crawlin === true) {
    text('  ');
    el('em', {}, () => {
      text(' ');
      if (s.serfsay === 1) {
        text("There we go. Suck daddy's cock… Mmh…");
      }
      text(' ');
      if (s.serfsay === 2) {
        text("That's it. Take it deeper. You're such a good little slut…");
      }
      text(' ');
      if (s.serfsay === 3) {
        text('Mmmh… Yes… Do it like that.');
      }
      text(' ');
      if (s.serfsay >= 4) {
        text("MMh, that's right. Work it good. Oh, you little slut.");
      }
      html('<br><br> Oh, Mr. ');
      show(s.pcLastName, '$pcLastName');
      text(". I'm ready in just a moment. ");
      if (t.npc.usecrawl <= 0) {
        text("And sorry, I know the rules around here. I just couldn't help myself.");
      }
      text(' ');
    });
    html('<br><br>');
    show(t.npc.girlname, '_npc.girlname');
    html("'s <strong>Happiness (+2)</strong> has increased! ");
    t.npc.happiness += 2;
    text(' ');
  }
  text(' ');
  if (t.serfdia === 8 && t.crawlin !== true) {
    text('  ');
    el('em', {}, () => {
      text(' ');
      if (t.guardtalk === true) {
        text(' ');
        if (t.npc.girlid === 31) {
          text(' ');
          if (s.serfsay === 1) {
            text("Daddy say's it's dangur-es over there.");
          }
          text(' ');
          if (s.serfsay === 2) {
            text('That would never be okay with daddy. Ah-nah. No way.');
          }
          text(' ');
          if (s.serfsay === 3) {
            text('Are you for real, Mister? Is that true? Wow.');
          }
          text(' ');
          if (s.serfsay >= 4) {
            text('Haha, you sooo funny.');
          }
          html("<br><br> Oh, Master, sir. I didn't see ya. Need my help? ");
        } else {
          text(' ');
          if (s.serfsay === 1) {
            text("The other? Nah, he didn't make it back.");
          }
          text(' ');
          if (s.serfsay === 2) {
            text('Yeah, that gun is a killer. Too expensive, though. Wouldn’t make such a request.');
          }
          text(' ');
          if (s.serfsay === 3) {
            text("I know. It's too heavy. And got no ventilation.");
          }
          text(' ');
          if (s.serfsay >= 4) {
            text("I'd love to try it. We could head over to Walton's firing range later?");
          }
          html('<br><br> Oh, sorry, Mr. ');
          show(s.pcLastName, '$pcLastName');
          text('. Didn’t see you. You need my assistance? ');
        }
        text(' ');
      } else {
        text(' ');
        if (s.serfsay === 1) {
          text('Hello, Sir. Can I help you?');
        }
        text(' ');
        if (s.serfsay === 2) {
          text('Yes, Commander?');
        }
        text(' ');
        if (s.serfsay === 3) {
          text('Commander (nod).');
        }
        text(' ');
        if (s.serfsay >= 4) {
          text('Greetings. Need my help?');
        }
        text(' ');
      }
      text(' ');
    });
    text(' ');
  }
  text(' ');
  if (t.serfdia === 9) {
    text('  ');
    el('em', {}, () => {
      text(' ');
      if (t.love === 2) {
        text(' ');
        if (s.serfsay === 1) {
          text('Never again after dark. Got it?');
        }
        text(' ');
        if (s.serfsay === 2) {
          text('It stays shut, no matter what, okay?');
        }
        text(' ');
        if (s.serfsay === 3) {
          text("That's for ammo making. It's not something you put in your Master's dinner. Got it? ");
        }
        text(' ');
        if (s.serfsay >= 4) {
          text('Never, ever leave it open again, okay?');
        }
        text(' ');
      } else {
        text(' ');
        if (s.serfsay === 1) {
          text('Yes, Sir?');
        }
        text(' ');
        if (s.serfsay === 2) {
          text('Hello, Sir. Are we heading out?');
        }
        text(' ');
        if (s.serfsay === 3) {
          text("All's good, Sir?");
        }
        text(' ');
        if (s.serfsay >= 4) {
          text('Commander!');
        }
        text(' ');
      }
      text(' ');
    });
    text(' ');
  }
  text(' ');
  if (t.serfdia === 10) {
    text('  ');
    el('em', {}, () => {
      text(' ');
      if (t.cashdec === true) {
        text(' ');
        if (t.devo === true && t.liq === true) {
          text(' ');
          if (s.serfsay === 1) {
            text('Damn. Wrong bottle!');
          }
          text(' ');
          if (s.serfsay === 2) {
            text("By the love of our Lord, this isn't lemonade!");
          }
          text(' ');
          if (s.serfsay === 3) {
            text(' In the Lord’s name, what is this brew?');
          }
          text(' ');
          if (s.serfsay === 4) {
            text("By God's grace. This is spirits and not wine. Awful.");
          }
          text(' ');
        } else {
          text(' ');
          if (s.serfsay === 1) {
            text('Oh, I absolutely love this. The taste. Almost pre-severance.');
          }
          text(' ');
          if (s.serfsay === 2) {
            text("Mmh… This taste so good. Okay, what's up?");
          }
          text(' ');
          if (s.serfsay === 3) {
            text("Yeah? Can't you see I'm busy? Haha, just kidding. Have some!");
          }
          text(' ');
          if (s.serfsay >= 4) {
            text("This one's going into my adventure gear. Salary, lodging and food – all included, right (smile)? ");
          }
          text(' ');
        }
        text(' ');
      } else {
        text(' ');
        if (t.devo === true) {
          text(' ');
          if (s.serfsay === 1) {
            text('Blessings to you, commander.');
          }
          text(' ');
          if (s.serfsay === 2) {
            text('How can I be of service?');
          }
          text(' ');
          if (s.serfsay === 3) {
            text('Greetings, ');
            show(t.npc.callname, '_npc.callname');
            text('. I have just finished praying. How can I be of service?');
          }
          text(' ');
          if (s.serfsay >= 4) {
            text(" God’s light be with you, commander. What's happening today?");
          }
          text(' ');
        } else {
          text(' ');
          if (s.serfsay === 1) {
            text('Yeah?');
          }
          text(' ');
          if (s.serfsay === 2) {
            text('Howdy, commander.');
          }
          text(' ');
          if (s.serfsay === 3) {
            text("Well, well. Look who's done chasing wrool cats. ");
          }
          text(' ');
          if (s.serfsay >= 4) {
            text("Hey, cheer up. There's always another day to look forward to.");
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
  if (t.serfdia === 11) {
    text('  ');
    el('em', {}, () => {
      text(' ');
      if (t.rachelhere === 2) {
        text(' ');
        if (s.serfsay === 1) {
          text("Oh, that is no match. Mine fräulein's hair is much smoother than that.");
        }
        text(' ');
        if (s.serfsay === 2) {
          text('And Ish would very much like to accompany you there one day. Just give me the word, fräulein. ');
        }
        text(' ');
        if (s.serfsay === 3) {
          text('Your voice is like an Adele. So beautiful. There is much potential in you, Rachel.');
        }
        text(' ');
        if (s.serfsay >= 4) {
          text('Not only does mein fräulein own a beautiful voice, she is also of exceptional beauty.');
        }
        text(' ');
      } else {
        text(' ');
        if (s.serfsay === 1) {
          if (t.devo === true) {
            text(' God’s peace be upon you, commander. How can I be of service?');
          } else {
            text('Commander ');
            show(s.pcLastName, '$pcLastName');
            text('?');
          }
        }
        text(' ');
        if (s.serfsay === 2) {
          text('Yes, commander?');
        }
        text(' ');
        if (s.serfsay === 3) {
          text("Greetings. How's the situation?");
        }
        text(' ');
        if (s.serfsay >= 4) {
          text('Oh, Mr. ');
          show(s.pcLastName, '$pcLastName');
          if (t.devo === true) {
            text(', blessings to you');
          }
          text('. How can I help?');
        }
        text(' ');
      }
      text(' ');
    });
    text(' ');
  }
  text(' ');
  if (t.serfdia === 12) {
    text('  ');
    el('em', {}, () => {
      text(' ');
      if (s.serfsay === 1) {
        text('Commander!');
      }
      text(' ');
      if (s.serfsay === 2) {
        if (t.devo === true) {
          text('Hail in the Lord’s name, commander.');
        } else {
          text('Yes, Sir?');
        }
      }
      text(' ');
      if (s.serfsay === 3) {
        text('Commander (nod). ');
        if (t.devo === true) {
          text('Blessings.');
        }
      }
      text(' ');
      if (s.serfsay >= 4) {
        text('Yes, Commander?');
      }
      text(' ');
    });
    text(' ');
  }
  text(' ');
  if (t.serfdia >= 1 && t.serfdia <= 12 && t.npc.sex === 0 && t.npc.pregnant >= 201 && s.serfsay >= 2) {
    text(' ');
    t.ranpreg = random(1, 5);
    text(' ');
    el('em', {}, () => {
      text(' ');
      if (t.ranpreg === 1) {
        text('Phew. This boy here is getting a bit heavy.');
      }
      text(' ');
      if (t.ranpreg === 2) {
        text("I need to rest. I'm getting awfully heavy.");
      }
      text(' ');
      if (t.ranpreg === 3) {
        text('What do you think it is? A boy?');
      }
      text(' ');
      if (t.ranpreg === 4) {
        text('I really need to rest. We both of us do (nods at her stomach).');
      }
      text(' ');
      if (t.ranpreg === 5) {
        text("Man, this is getting heavy. I'm exhausted.");
      }
      text(' ');
    });
    text(' ');
  }
  text(' ');
  if (t.serfdia === 13) {
    text('  ');
    el('em', {}, () => {
      text(' ');
      if (t.npc.sex === 0) {
        text(' ');
        if (t.npc.age <= 13) {
          text(' ');
          if (s.serfsay === 1) {
            text('Yeah, daddy? What is it?');
          }
          text(' ');
          if (s.serfsay === 2) {
            text('Yes, dad…??');
          }
          text(' ');
          if (s.serfsay === 3) {
            text('WHAT?');
          }
          text(' ');
          if (s.serfsay >= 4) {
            text('Yeah, what?');
          }
          text(' ');
        } else {
          text(' ');
          if (s.serfsay === 1) {
            text("Oh, hello dad. What's up?");
          }
          text(' ');
          if (s.serfsay === 2) {
            text("Hey, what's up?");
          }
          text(' ');
          if (s.serfsay === 3) {
            text("You look handsome today, dad. What's going on?");
          }
          text(' ');
          if (s.serfsay >= 4) {
            text("Hey. What's up?");
          }
          text(' ');
        }
        text(' ');
      } else {
        text(' ');
        if (t.npc.age <= 13) {
          text(' ');
          if (s.serfsay === 1) {
            text("Hey, dad. Please… Can't we do something? Go throw rocks at the fishes. Anything!");
          }
          text(' ');
          if (s.serfsay === 2) {
            text('Hey, dad. Wanna play some games?');
          }
          text(' ');
          if (s.serfsay === 3) {
            text('Hey dad.');
          }
          text(' ');
          if (s.serfsay >= 4) {
            text('Yeah?');
          }
          text(' ');
        } else {
          text(' ');
          if (s.serfsay === 1) {
            text('What is it?');
          }
          text(' ');
          if (s.serfsay === 2) {
            text("Yeah, dad, what the fuck? I'm busy here.");
          }
          text(' ');
          if (s.serfsay === 3) {
            text('Hey, dad. ');
          }
          text(' ');
          if (s.serfsay >= 4) {
            text("What is it? I'm just chilling.");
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
  if (t.serfdia === 14) {
    text('  ');
    el('em', {}, () => {
      text(' ');
      if (t.npc.sex === 0) {
        text(' ');
        if (t.npc.age <= 13) {
          text(' ');
          if (s.serfsay === 1) {
            text("Yeah, dad? What's up?");
          }
          text(' ');
          if (s.serfsay === 2) {
            text('Hey daddy!');
          }
          text(' ');
          if (s.serfsay === 3) {
            text("What's going on, dad?");
          }
          text(' ');
          if (s.serfsay >= 4) {
            text('Hey. Hug?');
          }
          text(' ');
        } else {
          text(' ');
          if (s.serfsay === 1) {
            text('Oh, hey dad. What do you want?');
          }
          text(' ');
          if (s.serfsay === 2) {
            text("Did you see that? Anyways… Something's up?");
          }
          text(' ');
          if (s.serfsay === 3) {
            text('Oh, hello.');
          }
          text(' ');
          if (s.serfsay >= 4) {
            text('Yeah?');
          }
          text(' ');
        }
        text(' ');
      } else {
        text(' ');
        if (t.brotalk === true) {
          text(' ');
          if (s.serfsay === 1) {
            text('This Joseph guy… My uncle… How old is he?');
          }
          text(' ');
          if (s.serfsay === 2) {
            text("You gotta tell me more about my uncle one day. He's such a mysterious guy.");
          }
          text(' ');
          if (s.serfsay === 3) {
            text('Wow. Look at this thing. What is it? Some kind of hook?');
          }
          text(' ');
          if (s.serfsay >= 4) {
            text("What's this? Oh. Wow. Yeah. My uncle's lived a very… special life.");
          }
          text(' ');
        } else {
          text(' ');
          if (t.npc.age <= 13) {
            text(' ');
            if (s.serfsay === 1) {
              text('Hey dad. Wanna do something?');
            }
            text(' ');
            if (s.serfsay === 2) {
              text('Hey!! Wanna head down to the boardwalks?');
            }
            text(' ');
            if (s.serfsay === 3) {
              text('Hello (smile).');
            }
            text(' ');
            if (s.serfsay >= 4) {
              text('Hey! Wanna play some games?');
            }
            text(' ');
          } else {
            text(' ');
            if (s.serfsay === 1) {
              text('Yeah?');
            }
            text(' ');
            if (s.serfsay === 2) {
              text('Oh, hey, dad.');
            }
            text(' ');
            if (s.serfsay === 3) {
              text("What's going on?");
            }
            text(' ');
            if (s.serfsay >= 4) {
              text("Hello. What's up?");
            }
            text(' ');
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
  if (t.serfdia === 15) {
    text('  ');
    el('em', {}, () => {
      text(' ');
      if (t.npc.sex === 0) {
        text(' ');
        if (t.npc.age <= 13) {
          text(' ');
          if (s.serfsay === 1) {
            text('Hey dad!');
          }
          text(' ');
          if (s.serfsay === 2) {
            text('Oh, hello daddy. How nice to see you.');
          }
          text(' ');
          if (s.serfsay === 3) {
            text('Hey! I missed you!');
          }
          text(' ');
          if (s.serfsay >= 4) {
            text('Oh, hello dad (smile). ');
          }
          text(' ');
        } else {
          text(' ');
          if (s.serfsay === 1) {
            text("Hey. My favorite man! What's going on?");
          }
          text(' ');
          if (s.serfsay === 2) {
            text('Hello, good Sir (smile). ');
            if (s.daycount <= 110) {
              text('Had your morning coffee yet?');
            }
          }
          text(' ');
          if (s.serfsay === 3) {
            text("Oh, hi. What's going on?");
          }
          text(' ');
          if (s.serfsay >= 4) {
            text("Hey! What's up?");
          }
          text(' ');
        }
        text(' ');
      } else {
        text(' ');
        if (t.npc.age <= 13) {
          text(' ');
          if (s.serfsay === 1) {
            text('Hello, father.');
          }
          text(' ');
          if (s.serfsay === 2) {
            text('Father (nod).');
          }
          text(' ');
          if (s.serfsay === 3) {
            text('Oh, dad! Hello.');
          }
          text(' ');
          if (s.serfsay >= 4) {
            text("Hey! What's up?");
          }
          text(' ');
        } else {
          text(' ');
          if (s.serfsay === 1) {
            text('Greetings, father.');
          }
          text(' ');
          if (s.serfsay === 2) {
            text(
              "Hello, dad. Got anything planned today? I've had a really good night's sleep. Just say the word if you want to team up. I heard ",
            );
            if (s.weatherroll <= 5) {
              text("there's some activity down in Stokke Hills. Maybe worth checking out?");
            } else {
              text("that some raiders came through Imogen's Barrow the other day. Maybe we could check it out?");
            }
          }
          text(' ');
          if (s.serfsay === 3) {
            text("Hey, dad. Anything's going down?");
          }
          text(' ');
          if (s.serfsay >= 4) {
            text('Hello, father (smile).');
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
  if (t.serfdia === 16) {
    text('  ');
    el('em', {}, () => {
      text(' ');
      if (t.npc.sex === 0) {
        text(' ');
        if (t.npc.age <= 13) {
          text(' ');
          if (s.serfsay === 1) {
            text('I hate you, dad!');
          }
          text(' ');
          if (s.serfsay === 2) {
            text('I don’t love you. Why are you so mean?');
          }
          text(' ');
          if (s.serfsay === 3) {
            text('W… What do you want? (angry stare)');
          }
          text(' ');
          if (s.serfsay >= 4) {
            text("(Sobbing) You're not a good dad!");
          }
          text(' ');
        } else {
          text(' ');
          if (s.serfsay === 1) {
            text('H… How can you treat me like this?');
          }
          text(' ');
          if (s.serfsay === 2) {
            text('Hey, asshole.');
          }
          text(' ');
          if (s.serfsay === 3) {
            text('What the fuck do you want?');
          }
          text(' ');
          if (s.serfsay >= 4) {
            text('I don’t wanna talk to you.');
          }
          text(' ');
        }
        text(' ');
      } else {
        text(' ');
        if (t.npc.age <= 13) {
          text(' ');
          if (s.serfsay === 1) {
            text('WHAT?');
          }
          text(' ');
          if (s.serfsay === 2) {
            text('I hate you!');
          }
          text(' ');
          if (s.serfsay === 3) {
            text('Leave me alone, please.');
          }
          text(' ');
          if (s.serfsay >= 4) {
            text('What do you want?');
          }
          text(' ');
        } else {
          text(' ');
          if (s.serfsay === 1) {
            text('Fuck. Leave me alone!');
          }
          text(' ');
          if (s.serfsay === 2) {
            text('Get outta my sight. Now.');
          }
          text(' ');
          if (s.serfsay === 3) {
            text('What the hell do you want, asshole?');
          }
          text(' ');
          if (s.serfsay >= 4) {
            text('Yeah…?');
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
  if (t.serfdia === 17) {
    text('  ');
    el('em', {}, () => {
      text(' ');
      if (t.nocloth === true) {
        text(' ');
        if (s.serfsay === 1) {
          text("I don’t know. This won't fit.");
        }
        text(' ');
        if (s.serfsay === 2) {
          if (t.npc.willpower >= 5) {
            text('Fuck.');
          } else {
            text('No.');
          }
          text(' This is too big for me.');
        }
        text(' ');
        if (s.serfsay === 3) {
          text('Honey, do you know where I put the red one?');
        }
        text(' ');
        if (s.serfsay >= 4) {
          text("I'd really like to wear that modified New Eden gown. Takes an hour to put on, though.");
        }
        text(' ');
      } else {
        text(' ');
        if (s.serfsay === 1) {
          text('(Yawn) Hey, honey.');
        }
        text(' ');
        if (s.serfsay === 2) {
          text('Want another round? Of coffee, that is.');
        }
        text(' ');
        if (s.serfsay === 3) {
          text('Hey, husband. Sleep okay?');
        }
        text(' ');
        if (s.serfsay >= 4) {
          text('Hello. Good morning and everything.');
        }
        text(' ');
      }
      text(' ');
    });
    text(' ');
  }
  text(' ');
  if (t.serfdia === 18) {
    text('  ');
    el('em', {}, () => {
      text(' ');
      if (s.serfsay === 1) {
        text('Good morning, honey.');
      }
      text(' ');
      if (s.serfsay === 2) {
        text('Oh, good morning to you, ');
        if (t.npc.willpower <= 4) {
          text('Mast…. I mean, husband.');
        } else {
          text('husband.');
        }
      }
      text(' ');
      if (s.serfsay === 3) {
        text('(Smile) Hello, honey.');
      }
      text(' ');
      if (s.serfsay >= 4) {
        if (t.npc.willpower <= 4) {
          text('Greetings, Master and Husband. Hope you slept well.');
        } else {
          text('Good morning. How are things with you?');
        }
      }
      text(' ');
    });
    text(' ');
  }
  text(' ');
  if (t.serfdia === 19) {
    text('  ');
    el('em', {}, () => {
      text(' ');
      if (s.serfsay === 1) {
        text(' ');
        if (t.npc.willpower <= 4) {
          text('Good morning, Master (smile). I.. I mean, dear husband.');
        } else {
          text('Good morning!');
        }
        text(' ');
      }
      text(' ');
      if (s.serfsay === 2) {
        if (t.npc.willpower <= 4) {
          text('Hello, great husband. How are you feeling today?');
        } else {
          text('Oh, good morning. Sleep okay?');
        }
        text(' ');
      }
      text(' ');
      if (s.serfsay === 3) {
        if (t.npc.willpower <= 4) {
          text(
            "All the best to you, husband. Hope you've slept well. I have my duties to perform today but let me know if there's anything you want from me.",
          );
        } else {
          text('(Yawn) Slept okay? I did… Almost too much of the good stuff.');
        }
        text(' ');
      }
      text(' ');
      if (s.serfsay >= 4) {
        if (t.npc.willpower <= 4) {
          text('Hello and good morning to you, husband.');
        } else {
          text('Oh, morning. Had your coffee?');
        }
        text(' ');
      }
      text(' ');
    });
    text(' ');
  }
  text(' ');
  if (t.serfdia === 20) {
    text('  ');
    el('em', {}, () => {
      text(' ');
      if (s.serfsay === 1) {
        text("Hello, honey. I'm really bored.");
      }
      text(' ');
      if (s.serfsay === 2) {
        text("Hi, dear. What's happening?");
      }
      text(' ');
      if (s.serfsay === 3) {
        text('Oh, just the man I wanted to see (smile).');
        if (t.npc.masterlove >= 80 && t.npc.likesadist >= 20) {
          text(' You know what this girl really needs? A good, hard fuck. Please!');
        }
      }
      text(' ');
      if (s.serfsay >= 4) {
        text('Oh, hello, dear.');
      }
      text(' ');
    });
    text(' ');
  }
  text(' ');
  if (t.serfdia === 21) {
    text('  ');
    el('em', {}, () => {
      text(' ');
      if (t.house === true) {
        text(' ');
        if (s.serfsay === 1) {
          text('I really like this place.');
        }
        text(' ');
        if (s.serfsay === 2) {
          text("Honey, I know you're considering it but I don’t want a whore house in here. ");
        }
        text(' ');
        if (s.serfsay === 3) {
          text("Oh, hello. (smile) I feel like a queen when I'm out here. This land is all ours");
          if (t.npc.willpower <= 4) {
            text('.. I mean, yours. Where are my manners');
          }
          text('.');
        }
        text(' ');
        if (s.serfsay >= 4) {
          text('Oh, hello, dear. Here comes the king of our realm!');
        }
        text(' ');
      } else {
        text(' ');
        if (s.serfsay === 1) {
          text("Hey, honey. What's up?");
        }
        text(' ');
        if (s.serfsay === 2) {
          text('Yes, husband?');
        }
        text(' ');
        if (s.serfsay === 3) {
          text(' ');
          if (t.npc.willpower >= 5) {
            text('Oh, hello!');
          } else {
            text('Great husband. Greetings to you.');
          }
          text(' ');
        }
        text(' ');
        if (s.serfsay >= 4) {
          if (t.npc.willpower >= 5) {
            text('Hey (smile). ');
          } else {
            text('Oh, my wonderful husband. You want me for something?');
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
  if (t.serfdia === 22) {
    text('  ');
    el('em', {}, () => {
      text(' ');
      if (s.serfsay === 1) {
        if (t.npc.willpower >= 5) {
          text('Oh, hello dear. Didn’t see you coming.');
        } else {
          text('Great Mast… I mean, husband. How are you? Can I be of service?');
        }
        text(' ');
      }
      text(' ');
      if (s.serfsay === 2) {
        if (t.npc.willpower >= 5) {
          text('Hi, honey (smile). You had something on your mind? ');
        } else {
          text('(Submissive gaze) Husband. Greetings to you.');
        }
        text(' ');
      }
      text(' ');
      if (s.serfsay === 3) {
        text('Oh, hello! ');
        if (t.npc.willpower <= 9) {
          text('Anything you want from me?');
        } else {
          text("How's your day going, husband?");
        }
      }
      text(' ');
      if (s.serfsay >= 4) {
        if (t.npc.willpower >= 5) {
          text("Hey, dear. What's up?");
        } else {
          text('Husband (deep bow). I hope your day is going well.');
        }
        text(' ');
      }
      text(' ');
    });
    text(' ');
  }
  text(' ');
  if (t.serfdia === 101) {
    text('  ');
    el('em', {}, () => {
      text(' ');
      if (t.npc.girlid === 30) {
        text(' ');
        if (s.serfsay <= 3) {
          text(
            "…yeah, so that's why my uncle is so fucking mad all the time. Three broken marriages. And he blames me for the last mishap. Come on! I was a teenager and his wife had like… one of Ikaanos' sexiest daughters. It was meant to happen, bro! And I'm happy for it. Gave me experience. ",
          );
        }
        text(' ');
        if (s.serfsay >= 4) {
          text(
            "…oh… I know. Not fun. Mom died when I was two and my dad an alcoholic… Eh, I'm still good. Still smokin'.",
          );
        }
        text(' ');
      } else {
        text(' ');
        t.chi = random(1, 10);
        text(' ');
        if (t.chi === 1) {
          text('Little did I know what Raana had in store for me…');
        }
        text(' ');
        if (t.chi === 2) {
          text('There was a field behind our house where we’d play until it got too dark to see.');
        }
        text(' ');
        if (t.chi === 3) {
          text('I remember the smell of the first rain every year. This place somehow reminds me about that feeling.');
        }
        text(' ');
        if (t.chi === 4) {
          text(
            'Sometimes I’d sit on the roof and just watch the clouds move... So full of thoughts. So full of expectations.',
          );
        }
        text(' ');
        if (t.chi === 5) {
          text(
            'We had a neighbor with a dog that followed us around like it was part of the group. (Laughs) Unfortunately, or fortunately, that dog hated wrool cats. ',
          );
        }
        text(' ');
        if (t.chi === 6) {
          text('My parents kept a small garden. I was mostly in charge of pulling weeds.');
        }
        text(' ');
        if (t.chi === 7) {
          text(
            'During the Raanic holidays, everyone on the street would hang the same kind of lights. It looked like one long string.',
          );
        }
        text(' ');
        if (t.chi === 8) {
          text(
            'There was a tree near the edge of town that everyone carved their names into. Mine’s still there, I think.',
          );
        }
        text(' ');
        if (t.chi === 9) {
          text('We never had an ENSYS unit, so we made up a lot of games instead.');
        }
        text(' ');
        if (t.chi === 10) {
          text('…it was quite nice but Raana ended up throwing me hard lessons as I grew older.');
        }
        text(' ');
      }
      text(' ');
    });
    text(' ');
  }
  text(' ');
  if (t.serfdia === 102) {
    text('  ');
    el('em', {}, () => {
      text(' ');
      if (t.npc.status >= 5) {
        text(' ');
        if (t.ranney === 1) {
          text('Commander? What are you thinking? Is this a joke?');
        }
        text(' ');
        if (t.ranney === 2) {
          text("That's a negative, Sir.");
        }
        text(' ');
        if (t.ranney === 3) {
          text("Are you out of your mind? I'm not some cattle slave.");
        }
        text(' ');
        if (t.ranney === 4) {
          text('(Laughter) In your dreams, boss.');
        }
        text(' ');
      } else {
        text(' ');
        if (t.ranney === 1) {
          text('Ehm… No thanks.');
        }
        text(' ');
        if (t.ranney === 2) {
          text("Oh, I don’t think I'll do that.");
        }
        text(' ');
        if (t.ranney === 3) {
          text('Ehm. No, thanks.');
        }
        text(' ');
        if (t.ranney === 4) {
          text("Are you serious? Well, I am. And it's a no, Sir.");
        }
        text(' ');
      }
      text(' ');
    });
    text(' ');
  }
  text(' ');
  if (t.serfdia === 103) {
    text('  ');
    el('em', {}, () => {
      text(' ');
      if (t.girlname === 'Bud') {
        text(' ');
        if (t.ran === 1) {
          text("I'm soooo happy we're doing this, bro. I know you're a busy man and everythin'.");
        }
        text(' ');
        if (t.ran === 2) {
          text("Hey, why don't we throw the awesomest party Redhaven has ever seen when we get back?");
        }
        text(' ');
        if (t.ran === 3) {
          text(
            "Yo, look over there. It's one of the Madrigals. We Waltons have a scope with them. Fucking she-haw bastards.",
          );
        }
        text(' ');
        if (t.ran >= 4) {
          text("Yo, bro, let's sit over here. So the Budman has his back covered. Haha!");
        }
        text(' ');
      } else {
        text(' ');
        if (t.ran === 1) {
          text('Thanks for taking me. Really appreciate it.');
        }
        text(' ');
        if (t.ran === 2) {
          text('Grabbing a beer together with my employer. Things are looking good for Mr. ');
          show(t.npc.last, '_npc.last');
          text(' (smile).');
        }
        text(' ');
        if (t.ran === 3) {
          text('Oh, look at that signorita over there. This place will do for tonight, hey?');
        }
        text(' ');
        if (t.ran >= 4) {
          text("So… I wonder what's on the menu.");
        }
        text(' ');
      }
      text(' ');
    });
    text(' ');
  }
  text(' ');
  if (t.serfdia === 104) {
    text('  ');
    el('em', {}, () => {
      text(' ');
      if (t.npc.girlid === 30) {
        text(' ');
        if (t.ranney === 1) {
          text("HAHA! You, fuck bro. That's insane!");
        }
        text(' ');
        if (t.ranney === 2) {
          text("(Hearty laughter) You fucking rule, dude. You're so funny.");
        }
        text(' ');
        if (t.ranney === 3) {
          text("(Loud laughter) You and me bro, we share the same humor. We're fucking brothers, yo!");
        }
        text(' ');
        if (t.ranney >= 4) {
          text('(Lough laughter) You insane bro. Come on, stop it. The Budman will have a heart attack.');
        }
        text(' ');
      }
      text(' ');
      if (t.npc.girlid === 29) {
        text(' ');
        if (t.ranney === 1) {
          text("Haha, that's funny. I used to throw jokes like that all the time when I was younger.");
        }
        text(' ');
        if (t.ranney === 2) {
          text('(Laughter) You sure know how to liven up the hay barn, Mr. ');
          show(s.pcLastName, '$pcLastName');
          text('.');
        }
        text(' ');
        if (t.ranney === 3) {
          text("Are you fucking insane? That's hilarious! ");
        }
        text(' ');
        if (t.ranney >= 4) {
          text('You should work as a comedian, not a gunfighter. Haha!');
        }
        text(' ');
      }
      text(' ');
      if (t.npc.girlid !== 30 && t.npc.girlid !== 29) {
        text(' ');
        if (t.ranney === 1) {
          text("Stop it! I'm gonna have a heart attack.");
        }
        text(' ');
        if (t.ranney === 2) {
          text("(Laughter) That's… That's actually funny. For real!");
        }
        text(' ');
        if (t.ranney === 3) {
          text("(Loud laughter) You're such a comedian, Mr. ");
          show(s.pcLastName, '$pcLastName');
          text(". I'm sure you're a favorite among the ladies. ");
        }
        text(' ');
        if (t.ranney >= 4) {
          text('Haha, no wonder you get to screw so much. Can get any girl you want with that wit of yours.');
        }
        text(' ');
      }
      text(' ');
    });
    text(' ');
  }
  text(' ');
  if (t.serfdia === 105) {
    text('  ');
    el('em', {}, () => {
      text(' ');
      if (t.npc.girlid === 21) {
        text(' ');
        if (t.ranney === 1) {
          text("Don’t you think I'm a bit overqualified sitting at a school bench like this?");
        }
        text(' ');
        if (t.ranney === 2) {
          text('(Laughter) Is this a roleplay or something? You want me to be your student? Interesting.');
        }
        text(' ');
        if (t.ranney === 3) {
          text("I really should get back what I'm here for.");
        }
        text(' ');
        if (t.ranney >= 4) {
          text('Okay, Sir. I hope this will be fruitful.');
        }
        text(' ');
      } else {
        text(' ');
        if (t.npc.masterlove >= 15 && t.npc.scarefactor <= 2) {
          text(' ');
          if (t.ranney === 1) {
            text('Alright. This feels a little odd but okay!');
          }
          text(' ');
          if (t.ranney === 2) {
            if (t.npc.girlid === 30) {
              text("You man, why don't we let a girl play as our sexy schoolteacher instead?");
            } else {
              text("Okay. I'm… ready!");
            }
          }
          text(' ');
          if (t.ranney === 3) {
            text('Alright. I can take this chair? Thank you.');
          }
          text(' ');
          if (t.ranney >= 4) {
            text('Wow. This will be interesting. I guess (nervous laughter).');
          }
          text(' ');
        } else {
          text(' ');
          if (t.ranney === 1) {
            text("(Glares) What's the point in all this?");
          }
          text(' ');
          if (t.ranney === 2) {
            text("(Laughs) This is pathetic. You think I'll listen to you?");
          }
          text(' ');
          if (t.ranney === 3) {
            text('Are you serious?');
          }
          text(' ');
          if (t.ranney >= 4) {
            text("You really think I'm going to listen? It's your loss.");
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
  if (t.serfdia === 106) {
    text('  ');
    el('em', {}, () => {
      text(' ');
      if (s.serfsay === 1) {
        text('(Yawn) Nothing to report, Sir.');
      }
      text(' ');
      if (s.serfsay === 2) {
        text('Oh. Hello. ');
        if (t.npc.girlid === 30) {
          text('I have such a hangover, bro.');
        }
      }
      text(' ');
      if (s.serfsay === 3) {
        text('Good m… Commander!');
      }
      text(' ');
      if (s.serfsay >= 4) {
        text("Hey. What's up?");
      }
      text(' ');
    });
    text(' ');
  }
  text(' ');
  if (t.serfdia === 107) {
    text('  ');
    el('em', {}, () => {
      text(' ');
      if (s.serfsay === 1) {
        text('Commander!');
      }
      text(' ');
      if (s.serfsay === 2) {
        text('Hey! Nothing to report so far. ');
        if (t.npc.girlid === 30) {
          text("If any of your bitches would run away, I'll deal with it, bro.");
        }
      }
      text(' ');
      if (s.serfsay === 3) {
        text("Sir! All's good here.");
      }
      text(' ');
      if (s.serfsay >= 4) {
        text('Greetings, Mr. ');
        show(s.pcLastName, '$pcLastName');
        text('.');
      }
      text(' ');
    });
    text(' ');
  }
  text(' ');
  if (t.serfdia === 108) {
    text('  ');
    el('em', {}, () => {
      text(' ');
      if (s.serfsay === 1) {
        text('Ah, Sir. I was just about to head out.');
      }
      text(' ');
      if (s.serfsay === 2) {
        text('Oh. Hello. Very calm so far. Nothing to report. At all. ');
        if (t.npc.girlid === 30) {
          text('(Hides away a beer bottle)');
        }
      }
      text(' ');
      if (s.serfsay === 3) {
        text("Oh, it's you! You startled me.");
      }
      text(' ');
      if (s.serfsay >= 4) {
        text('Oh Moon-fucking hell, you scared me.');
      }
      text(' ');
    });
    text(' ');
  }
  text(' ');
  if (t.serfdia === 109) {
    text('  ');
    el('em', {}, () => {
      text(' ');
      if (s.serfsay === 1) {
        text('Commander!');
      }
      text(' ');
      if (s.serfsay === 2) {
        text('Hello, Sir. Looking good so far. ');
        if (t.npc.girlid === 30) {
          text("If any of your bitches would run away, I'll deal with it, bro.");
        }
      }
      text(' ');
      if (s.serfsay === 3) {
        text('Sir! How can I assist you?');
      }
      text(' ');
      if (s.serfsay >= 4) {
        text('Commander! Any new orders?');
      }
      text(' ');
    });
    text(' ');
  }
  text(' ');
  if (t.serfdia === 110) {
    text('  ');
    el('em', {}, () => {
      text(' ');
      if (s.serfsay === 1) {
        text('Ohh. Getting a bit hot here.');
      }
      text(' ');
      if (s.serfsay === 2) {
        text('Hello. Yes? ');
        if (t.npc.girlid === 34) {
          text('Ich been a bit drowsy today, my herr. Sorry for that.');
        }
      }
      text(' ');
      if (s.serfsay === 3) {
        text('Yes? Are you here to dismiss me?');
      }
      text(' ');
      if (s.serfsay >= 4) {
        text("(Yawn) Patrol duty. It's a long time ago I did this.");
      }
      text(' ');
    });
    text(' ');
  }
  text(' ');
  if (t.serfdia === 111) {
    text('  ');
    el('em', {}, () => {
      text(' ');
      if (s.serfsay === 1) {
        text('Commander!');
      }
      text(' ');
      if (s.serfsay === 2) {
        text('Hey, Sir! Heading out? ');
        if (t.npc.girlid === 27) {
          text("I just need to fix my W.E.G.A. neck guard then I'm ready.");
        }
      }
      text(' ');
      if (s.serfsay === 3) {
        text('Sir!');
      }
      text(' ');
      if (s.serfsay >= 4) {
        text("Commander! What's happening?");
      }
      text(' ');
    });
    text(' ');
  }
  text(' ');
  if (t.serfdia === 112) {
    text('  ');
    el('em', {}, () => {
      text(' ');
      if (s.serfsay === 1) {
        text('(Yawn) What do you want?');
      }
      text(' ');
      if (s.serfsay === 2) {
        text('(Yawn) Yes? ');
        if (t.npc.girlid === 23) {
          text('Hey, at least the air is better here than in Warrior Hall.');
        }
      }
      text(' ');
      if (s.serfsay === 3) {
        text('Yes? What? Is Redhaven on fire?');
      }
      text(' ');
      if (s.serfsay >= 4) {
        text('WHAT?');
      }
      text(' ');
    });
    text(' ');
  }
  text(' ');
  if (t.serfdia === 113) {
    text('  ');
    el('em', {}, () => {
      text(' ');
      if (s.serfsay === 1) {
        text('Commander ');
        show(s.pcLastName, '$pcLastName');
        text('!');
      }
      text(' ');
      if (s.serfsay === 2) {
        text('Nothing to report yet, Sir. ');
        if (t.npc.girlid === 27) {
          text("Armor's all charged and ready if we're heading out.");
        }
      }
      text(' ');
      if (s.serfsay === 3) {
        text('Sir! You need my help?');
      }
      text(' ');
      if (s.serfsay >= 4) {
        text('Commander! Any orders?');
      }
      text(' ');
    });
    text(' ');
  }
  text(' ');
  if (t.serfdia === 114) {
    text('  ');
    el('em', {}, () => {
      text(' ');
      if (t.npc.status === 9 && t.npc.masterlove >= 60) {
        text(' ');
        if (t.npc.sex === 0) {
          text(' ');
          if (t.ranney === 1) {
            text(' ');
            if (t.npc.age <= 14) {
              text('Thanks daddy for taking me! I love this place.');
            } else {
              text('Hey, dad? You want me to fetch some sweets for the movie?');
            }
            text(' ');
          }
          text(' ');
          if (t.ranney === 2) {
            if (t.npc.age <= 14) {
              text('Wow. This place is so magical.');
            } else {
              text("I'm so excited, dad (smile).");
            }
            text(' ');
          }
          text(' ');
          if (t.ranney === 3) {
            text('Front row. Please?');
          }
          text(' ');
          if (t.ranney >= 4) {
            text(
              "Oh, shit. (Whisper) Look, it's the Tillingast grandchild. He's such a creep. Looking at me with those hungry pig-eyes of his.",
            );
          }
          text(' ');
        } else {
          text(' ');
          if (t.ranney === 1) {
            text("Hope we'll see an action movie tonight.");
          }
          text(' ');
          if (t.ranney === 2) {
            if (t.npc.age <= 14) {
              text("Oh, look at that poster! It's dinosaurs!");
            } else {
              text('I hope Robin of Sherwood is on.');
            }
            text(' ');
          }
          text(' ');
          if (t.ranney === 3) {
            text('This is gonna be so sweet, dad.');
          }
          text(' ');
          if (t.ranney >= 4) {
            text('Oh, look how many people. Popular place, obviously.');
          }
          text(' ');
        }
        text(' ');
      } else {
        text(' ');
        if (t.npc.sex === 0) {
          text(' ');
          if (t.ranney === 1) {
            text(' ');
            if (t.npc.status >= 4 && t.npc.status <= 8) {
              text('Hey, commander. Thanks for the initiative.');
            } else {
              text('Wow. Look at all those posters. So colorful.');
            }
            text(' ');
          }
          text(' ');
          if (t.ranney === 2) {
            if (t.npc.status >= 4 && t.npc.status <= 8 && t.npc.masterlove <= 49) {
              text('Alright, Sir, thanks for taking me. But don’t try anything funny. (wry smile)');
            } else {
              text("I wonder what they'll show tonight…");
            }
            text(' ');
          }
          text(' ');
          if (t.ranney === 3) {
            text('Oh. This is quite the crowd. ');
            if (t.npc.willpower <= 4 && t.npc.likesadist >= 50) {
              text(
                "(Whisper) And just say the word when we're seated. I'm ready with my mouth if you want some carnal entertainment too.",
              );
            }
          }
          text(' ');
          if (t.ranney >= 4) {
            text('I heard this building is almost 300 years old. Insane! ');
          }
          text(' ');
        } else {
          text(' ');
          if (t.ranney === 1) {
            text('Oh. Look at all the people.');
          }
          text(' ');
          if (t.ranney === 2) {
            text('Wow. Quite the crowd in here.');
          }
          text(' ');
          if (t.ranney === 3) {
            if (t.npc.girlid === 30) {
              text("You, bro, this will be effin' awesome.");
            } else {
              text("It's your turn to pay, right? (smile)");
            }
          }
          text(' ');
          if (t.ranney >= 4) {
            if (t.npc.masterlove >= 60) {
              text('Great initiative, brother. And it looks like my faorite show is on.');
            } else {
              text('This will be interesting. Sweets?');
            }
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
  if (t.serfdia === 115) {
    text('  ');
    el('em', {}, () => {
      text(' ');
      if (t.ranney === 1) {
        text('Oh. Sir. Just doing some preparations for the day.');
      }
      text(' ');
      if (t.ranney === 2) {
        text('Hello, Sir. Got anything planned for me? ');
        if (t.npc.wear === 'maid') {
          text('I have to clean my suit before I can start working, however.');
        }
      }
      text(' ');
      if (t.ranney === 3) {
        text('Oh, hello Sir! How is your morning?');
      }
      text(' ');
      if (t.ranney >= 4) {
        text(
          "Good morning, Sir (yawning). I thought I'd start with some chores in about an hour or so. Got a… sprained ankle I need to attend first. ",
        );
      }
      text(' ');
    });
    text(' ');
  }
  text(' ');
  if (t.serfdia === 116) {
    text('  ');
    el('em', {}, () => {
      text(' ');
      if (t.npc.girlid === 31) {
        text(' ');
        if (t.ranney === 1) {
          text('Goods morning to you, friend. I mean Sir!');
        }
        text(' ');
        if (t.ranney === 2) {
          text("Sir, hello Sir! Any fun happenin' today?");
        }
        text(' ');
        if (t.ranney === 3) {
          text('Oh, hello dadd… I mean, Sir!');
        }
        text(' ');
        if (t.ranney >= 4) {
          text('Kyle is ready, Sir! You wanna me to bring out a weapon if we go?');
        }
        text(' ');
      } else {
        text(' ');
        if (t.ranney === 1) {
          text('Oh. Sir. Any visitors expected today?');
        }
        text(' ');
        if (t.ranney === 2) {
          text('Good morning, Sir. Sleep well?');
        }
        text(' ');
        if (t.ranney === 3) {
          text('Good morning, Sir! The firewood dealer was just here. I told him to come back tomorrow.');
        }
        text(' ');
        if (t.ranney >= 4) {
          text('Good morning, Sir (yawning). That spinning wheel charlatan was just here. I told him to get lost.');
        }
        text(' ');
      }
      text(' ');
    });
    text(' ');
  }
  text(' ');
  if (t.serfdia === 117) {
    text('  ');
    el('em', {}, () => {
      text(' ');
      if (t.npc.girlid === 31) {
        text(' ');
        if (t.ranney === 1) {
          text('Good morning dad!');
        }
        text(' ');
        if (t.ranney === 2) {
          text('This here blanket was hanging bad, Sir.');
        }
        text(' ');
        if (t.ranney === 3) {
          text(
            'Oh, hello Sir. Sometimes I feel like a maid and not a footsie. I like that feeling. Makes me warm inside.',
          );
        }
        text(' ');
        if (t.ranney >= 4) {
          text('Sir! Can Kyle sometimes be a maid too? No?');
        }
        text(' ');
      } else {
        text(' ');
        if (t.ranney === 1) {
          text('There, Sir. Perfection.');
        }
        text(' ');
        if (t.ranney === 2) {
          text("Good morning, Sir. Ah, sometimes this house needs a man's touch, even for things reserved for maids.");
        }
        text(' ');
        if (t.ranney === 3) {
          text('Good morning, Sir! Everything looks okay up here.');
        }
        text(' ');
        if (t.ranney >= 4) {
          text('Sir! Good morning. How are things with you?');
        }
        text(' ');
      }
      text(' ');
    });
    text(' ');
  }
  text(' ');
  if (t.serfdia === 118) {
    text('  ');
    el('em', {}, () => {
      text(' ');
      if (t.npc.girlid === 31) {
        text(' ');
        if (t.ranney === 1) {
          text("Sir! Good mornin' Sir!");
        }
        text(' ');
        if (t.ranney === 2) {
          text('Sir, hello Sir!');
        }
        text(' ');
        if (t.ranney === 3) {
          text('Good morning fath… I mean Sir!');
        }
        text(' ');
        if (t.ranney >= 4) {
          text("Kyle is just out doin' his runnings! Sir!");
        }
        text(' ');
      } else {
        text(' ');
        if (t.ranney === 1) {
          text('Oh. Sir! Need to do something about this dungah moss. ');
        }
        text(' ');
        if (t.ranney === 2) {
          text('Good morning, Sir. Lovely morning? ');
          if (s.weatherroll <= 3) {
            text('I  guess not. The rain is getting worse.');
          }
        }
        text(' ');
        if (t.ranney === 3) {
          text('Good morning, Sir!');
        }
        text(' ');
        if (t.ranney >= 4) {
          text('Oh hello, Sir. Everything looks to be in order out here. You want me inside?');
        }
        text(' ');
      }
      text(' ');
    });
    text(' ');
  }
  text(' ');
  if (t.serfdia === 119) {
    text('  ');
    el('em', {}, () => {
      text(' ');
      if (t.ranney === 1) {
        text('Oh, Master. Hello.');
      }
      text(' ');
      if (t.ranney === 2) {
        text('Sir, just making sure there are no bugs here (smiles).');
      }
      text(' ');
      if (t.ranney === 3) {
        text('Good day, Sir. There… Spotless!');
      }
      text(' ');
      if (t.ranney >= 4) {
        text("Oh, good day, Sir. I'm almost done here.");
      }
      text(' ');
    });
    text(' ');
  }
  text(' ');
  if (t.serfdia === 120) {
    text('  ');
    el('em', {}, () => {
      text(' ');
      if (t.ranney === 1) {
        text('Good day, Sir. You want me for anything?');
      }
      text(' ');
      if (t.ranney === 2) {
        text('Sir! How can I be of service?');
      }
      text(' ');
      if (t.ranney === 3) {
        text('Good day my Lord. How can I assist you?');
      }
      text(' ');
      if (t.ranney >= 4) {
        text('Oh, good day, Sir.');
      }
      text(' ');
    });
    text(' ');
  }
  text(' ');
  if (t.serfdia === 121) {
    text('  ');
    el('em', {}, () => {
      text(' ');
      if (t.ranney === 1) {
        text('Good day, Sir. Damn. I need some coffee.');
      }
      text(' ');
      if (t.ranney === 2) {
        text("Hey. You know if he coffee's still hot?");
      }
      text(' ');
      if (t.ranney === 3) {
        text('Good day. Need anything from me?');
      }
      text(' ');
      if (t.ranney >= 4) {
        text('Oh, good day, Sir. Sorry, got a real headache.');
      }
      text(' ');
    });
    text(' ');
  }
  text(' ');
  if (t.serfdia === 122) {
    text('  ');
    el('em', {}, () => {
      text(' ');
      if (t.ranney === 1) {
        text('Good day, Sir!');
      }
      text(' ');
      if (t.ranney === 2) {
        text('Hey. Anything special planned?');
      }
      text(' ');
      if (t.ranney === 3) {
        text('Good day. You need me, Sir?');
      }
      text(' ');
      if (t.ranney >= 4) {
        text('Oh, good day, Sir!');
      }
      text(' ');
    });
    text(' ');
  }
  text(' ');
  if (t.serfdia === 123) {
    text('  ');
    el('em', {}, () => {
      text(' ');
      if (t.ranney === 1) {
        text(' ');
        if (s.girlroll >= 4) {
          text('Oh, hello, Sir! I guess your investments are paying off? Should be here any minute now.');
        } else {
          text('Good day, Sir!');
        }
        text(' ');
      }
      text(' ');
      if (t.ranney === 2) {
        if (s.girlroll >= 4) {
          text("Should be here soon. I'll make sure to have it delivered to your office.");
        } else {
          text('Good day. Can I help you?');
        }
        text(' ');
      }
      text(' ');
      if (t.ranney === 3) {
        text('Good day. You need me, Sir?');
      }
      text(' ');
      if (t.ranney >= 4) {
        text('Oh, good day, Sir!');
      }
      text(' ');
    });
    text(' ');
  }
  text('  ');
  if (t.serfdia === 124) {
    text('  ');
    t.ranney = random(1, 6);
    text(' ');
    el('em', {}, () => {
      text(' ');
      if (t.ranney === 1) {
        if (t.npc.likesadist >= 70) {
          text(
            '(Low voice) I don’t mind If you get fucked by my husband. Just make sure you don’t enjoy it. But make really, really sure that he enjoys your pussy. Understood?',
          );
        } else {
          text("Take that to the living room. I'll be with you in a minute.");
        }
      }
      text(' ');
      if (t.ranney === 2) {
        text('So, are we clear? You can go now.');
      }
      text(' ');
      if (t.ranney === 3) {
        if (
          s.npc.av1.bondage <= 0 &&
          s.npc.av1.health >= 5 &&
          s.npc.av1.tempstamina >= 5 &&
          s.npc.av1.busy === 0 &&
          s.npc.av1.cumpussy >= 25 &&
          t.npc.likesadist >= 30 &&
          t.npc.girlid !== 1 &&
          s.npc.av1.state >= 1
        ) {
          text(
            "Lovisa. I know my husband likes that tight pussy of yours but you don't have to walk around acting so proud about it. Understood?",
          );
        } else {
          text('We need two more. Go see if you can find any in the garden.');
        }
      }
      text(' ');
      if (t.ranney === 4) {
        text('Oow… These flowers are all withered. Go out and see if you can find better ones.');
      }
      text(' ');
      if (t.ranney === 5) {
        text(' ');
        if (t.npc.likesadist >= 90) {
          text(
            'Stick that tushy out a little better, will you. My husband likes having his wares willing and ready. Alright, you can return to what you were doing.',
          );
        } else {
          text("I hope we're on the same level. Okay? Good. Now go, please.");
        }
        text(' ');
      }
      text(' ');
      if (t.ranney === 6) {
        text(' ');
        if (t.npc.likesadist >= 90) {
          text(
            "We really need to set you up with a pair of really heavy golden nipple rods, honey. That would satisfy my husband even more. Alright, you can go. He's here.",
          );
        } else {
          text('Oh, just what I needed. Thank you. Yes, you may go.');
        }
        text(' ');
      }
      text(' ');
    });
    html('<br><br>');
    show(t.npc.girlname, '_npc.girlname');
    text(' then turns toward you and says: ');
  }
  text(' ');
  if (t.serfdia === 999) {
    text('  ');
    el('em', {}, () => {
      text(' ');
      if (t.ranney === 1) {
        text('xx');
      }
      text(' ');
      if (t.ranney === 2) {
        text('xx');
      }
      text(' ');
      if (t.ranney === 3) {
        text('xx');
      }
      text(' ');
      if (t.ranney >= 4) {
        text('xx');
      }
      text(' ');
    });
    text(' ');
  }
  text(' ');
  if (t.char === true && t.npc.charisma <= 49 && s.serfsay === 4) {
    html('<br><br>');
    show(t.npc.girlname, '_npc.girlname');
    html("'s <strong>Charisma (+1)</strong> has increased! ");
    t.npc.charisma += 1;
    text(' ');
  }
  text(' ');
  if (t.workout === true && t.npc.dex <= 49 && s.serfsay === 3) {
    html('<br><br>');
    show(t.npc.girlname, '_npc.girlname');
    html("'s <strong>DEXTERITY (+1)</strong> has increased! ");
    t.npc.dex += 1;
    text(' ');
  }
  text(' ');
  if (t.admin === true && t.npc.admin <= 39 && s.serfsay === 1) {
    html('<br><br>');
    show(t.npc.girlname, '_npc.girlname');
    html("'s <strong>Administration (+1)</strong> has increased! ");
    t.npc.admin += 1;
    text(' ');
  }
  text(' ');
  if (t.love === 2) {
    text(' ');
    if (s.npc.av1.discipline <= 39) {
      html("<br><br> Lovisa's <strong>Discipline (+1)</strong> has increased! ");
      s.npc.av1.discipline += 1;
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (t.opu === true && s.creditevent === undefined) {
    html('<br><br> Your <strong>Influence (+10)</strong> has increased! ');
    s.credit += 10;
    text(' ');
    s.creditevent = true;
    text(' ');
  }
  text(' ');
  if (t.dis === true && s.repairfester >= 1 && s.repairevent === undefined) {
    html('<br><br> Your <strong>Disrepair (-2)</strong> has decreased! ');
    s.repairfester -= 2;
    text(' ');
    s.repairevent = true;
    text(' ');
  }
  text(' ');
  if (t.cashdec === true) {
    html('<br><br><strong>$100 removed from Inventory!</strong> ');
    s.cash -= 100;
    text(' ');
  }
  text(' ');
  if (t.corrmag === true && t.npc.likesadist <= 19) {
    html('<br><br>');
    show(t.npc.girlname, '_npc.girlname');
    html("'s <strong>Corruption (+1)</strong> has increased! ");
    t.npc.likesadist += 1;
    text(' ');
  }
  text(' ');
  if (t.beau === true && t.npc.beauty <= 49 && s.lossroll === 2) {
    html('<br><br>');
    show(t.npc.girlname, '_npc.girlname');
    html("'s <strong>Beauty (+1)</strong> has increased, however! ");
    t.npc.beauty += 1;
    text(' ');
  }
  text(' ');
  if (t.serfdia === 99) {
    text('  ');
    el('em', {}, () => {
      text(' ');
      if (s.serfsay === 1) {
        text('xx');
      }
      text(' ');
      if (s.serfsay === 2) {
        text('xx');
      }
      text(' ');
      if (s.serfsay === 3) {
        text('xx');
      }
      text(' ');
      if (s.serfsay >= 4) {
        text('xx');
      }
      text(' ');
    });
    text(' ');
  }
}
