// Migrated from Twine passage "PartySay" (tags: nobr).
import { el, html, random, s, show, t, text } from '../../api';

export const meta = { name: 'PartySay', tags: ['nobr'] };

export default function p_PartySay() {
  if (t.bigcrowd === true) {
    text(' ');
    t.ranbig = random(1, 5);
    text(' ');
    if (t.lovhere === true && t.ranbig <= 2) {
      html(' <strong>Lovisa:</strong> ');
      el('em', {}, () => {
        text(' ');
        if (s.npc.av1.masterlove >= 20 && s.npc.av1.scarefactor <= 2) {
          text(' ');
          if (t.ran3 === 1) {
            text(
              "Oh. How very nice to invite us here, Sir. Feels almost like one of Mr. Robert's dinners. In a miniature scale, of course.",
            );
          }
          text(' ');
          if (t.ran3 === 2) {
            text("Wow. What's all this? Thank you.");
          }
          text(' ');
          if (t.ran3 === 3) {
            text(
              "Thanks for inviting me. I hope I won't be a disappointment. Mr. Robert always said I was a small eater.",
            );
          }
          text(' ');
          if (s.guests >= 9) {
            text(" Ehm. It's gonna be a bit crowded, though. ");
          }
          text(' ');
        } else {
          text(" Oh. Okay. Yeah, is this your way of saying you're sorry? ");
        }
        text(' ');
      });
      text(' ');
    } else if (t.budhere === true && t.ranbig <= 4) {
      html(' <strong>Bud:</strong> ');
      el('em', {}, () => {
        text(' ');
        if (t.ran3 === 1) {
          text("Yo, smokin' nice bro. This is just what the budman needs.");
        }
        text(' ');
        if (t.ran3 === 2) {
          text('Wow, rad, dude. Rad! ');
          if (s.action5 === true) {
            text("And you picked my favorite wine. It's called Ex-pensive (laughter). ");
          }
        }
        text(' ');
        if (t.ran3 === 3) {
          if (s.action1 === true) {
            text('Oh, yo, dude. Real men eat meat. Good choice. Will make The Bud gang strong.');
          } else {
            text('This is all good for The Budman. I love fish! Not fishy stuff, though (laughter).');
          }
        }
        text(' ');
        if (s.guests >= 9) {
          text(" And look at all these people. We're gonna have the most awesomest party tonight. ");
        }
        text(' ');
      });
      text(' ');
      if (s.npc.av30.traitatt >= 96) {
        s.npc.av30.traitatt -= 1;
      }
      text(' ');
    } else if (t.anselhere === true && t.ranbig <= 2) {
      html(' <strong>Ansel:</strong> ');
      el('em', {}, () => {
        text(' ');
        if (t.ran3 === 1) {
          text('Wow. Party time. Good friends do this, man. Thanks.');
        }
        text(' ');
        if (t.ran3 === 2) {
          text('Thanks for inviting me, brother. This is just what I need.');
        }
        text(' ');
        if (t.ran3 === 3) {
          text('Yeah. Just what I needed. ');
          if (t.fcs >= 1) {
            text('And the entertainment is ready down below I see (snickering).');
          }
        }
        text(' ');
      });
      text(' ');
    } else if (t.spacehere === true) {
      html(' <strong>Space Marine:</strong> ');
      el('em', {}, () => {
        text(' ');
        if (t.ran3 === 1) {
          text('Thanks, Sir. This is… way better than what they serve in the barracks.');
        }
        text(' ');
        if (t.ran3 === 2) {
          text("Oh, you're spoiling this old soldier. Thanks, ");
          if (s.back_sold >= 3) {
            text('Captain');
          } else {
            text('Sir');
          }
          text('.');
        }
        text(' ');
        if (t.ran3 === 3) {
          if (s.back_sold >= 3) {
            text("Captain. What a nice surprise. You're really spoiling your crew, Sir.");
          } else {
            text("Thank you, Sir. This is way more than what I'm used to.");
          }
        }
        text(' ');
      });
      text(' ');
    } else if (t.ariahere === true && t.ranbig >= 3) {
      html(' <strong>Aria:</strong> ');
      el('em', {}, () => {
        text(' ');
        if (t.ran3 === 1) {
          text('Another Ikaanian feast. While the poor people starve. ');
          if (s.npc.av11.willpower <= 9) {
            text('Sorry, Master. What are my manners.');
          }
          text(' ');
        }
        text(' ');
        if (t.ran3 === 2) {
          if (s.npc.av11.willpower <= 9) {
            text('Thank you, Master. Thank you for arranging this.');
          } else {
            text(
              "Wow. Ehm… Don’t get me wrong. This is all fine and everything but I've grown really tired of... Eh, never mind. Let's eat.",
            );
          }
          text(' ');
        }
        text(' ');
        if (t.ran3 === 3) {
          text('You didn’t have to do this, Sir.');
        }
        text(' ');
      });
      text(' ');
    } else if (t.michhere === true) {
      html(' <strong>Michelle:</strong> ');
      el('em', {}, () => {
        text(' ');
        if (t.ran3 === 1) {
          text('Oh. Wow. I like to get spoiled. ');
          if (s.guests >= 5) {
            text("And we're quite a few people. This will be so fun!");
          }
        }
        text(' ');
        if (t.ran3 === 2) {
          text("Oh, I'm starving. ");
          if (s.action2 === true) {
            text('Ah. Fish. My favorite!');
          }
        }
        text(' ');
        if (t.ran3 === 3) {
          if (s.action2 === true) {
            text('Oh, I really love fish. This will be so good.');
          } else {
            text('Mmmh… Is that… meat? Well. Thanks, I guess.');
          }
        }
        text(' ');
      });
      text(' ');
    } else if (t.dakhere === true && t.ranbig <= 2) {
      html(' <strong>Dakota:</strong> ');
      el('em', {}, () => {
        text(' ');
        if (t.ran3 === 1) {
          text('Wow. I wish Aimee could see this. A real dinner. She can eat her gruel all for herself.');
        }
        text(' ');
        if (t.ran3 === 2) {
          text(
            "I've really moved up in society. From drafty rooms in Stokke Hills to a fine mansion in Redhaven (satisfied smile).",
          );
        }
        text(' ');
        if (t.ran3 === 3) {
          text('Wow… Thanks for inviting me. This looks really good.');
        }
        text(' ');
      });
      text(' ');
    } else {
      html('  <strong>Guest:</strong> ');
      el('em', {}, () => {
        text(' ');
        if (t.ran3 === 1) {
          text('Hmm… What are you serving tonight? ');
          if (s.action2 === true) {
            text('Fish? Mmmh. With chili? Nice.');
          } else {
            text('A meat. Just what I wanted.');
          }
        }
        text(' ');
        if (t.ran3 === 2) {
          text('Oh, ');
          show(s.pcFirstName, '$pcFirstName');
          text(", you've really outdone yourself.");
        }
        text(' ');
        if (t.ran3 === 3) {
          text("This will be delicious. I'm starving.");
        }
        text(' ');
      });
      text(' ');
    }
    text(' ');
  }
  text('   ');
  if (t.onedinner === true) {
    text(' ');
    t.ranbig = random(1, 5);
    text(' ');
    if (t.lovhere === true) {
      html(' <strong>Lovisa:</strong> ');
      el('em', {}, () => {
        text(' ');
        if (s.npc.av1.daysa <= 3) {
          text(' ');
          if (t.ran3 === 1) {
            text('Oh. Thanks… Mr. ');
            show(s.pcLastName, '$pcLastName');
            text('. I got the name right this time, I hope? (blush)');
          }
          text(' ');
          if (t.ran3 === 2) {
            text('You really try to spoil your new girls, Mr. Rob… Mr. ');
            show(s.pcLastName, '$pcLastName');
            text(". Sorry about that. I'm still used to my old life.");
          }
          text(' ');
          if (t.ran3 === 3) {
            text("Mr. Robert! I'm so… Oh, sorry, I mean Mr. ");
            show(s.pcLastName, '$pcLastName');
            text('. Terribly sorry, Sir. Thank you. Thanks for all this.');
          }
          text(' ');
        } else {
          text(' ');
          if (t.ran3 === 1) {
            text('Wow. You did all this? Why? Thank you, I guess.');
          }
          text(' ');
          if (t.ran3 === 2) {
            text("Now I'm starting to feel like a princess again. Thank you, Sir.");
          }
          text(' ');
          if (t.ran3 === 3) {
            text('This is too much, ');
            show(s.npc.av1.callname, '$npc.av1.callname');
            text('. Thanks! ');
            if (s.action2 === true) {
              text('And I love fish!');
            }
          }
          text(' ');
        }
        text(' ');
      });
      text(' ');
    } else if (t.budhere === true) {
      html(' <strong>Bud:</strong> ');
      el('em', {}, () => {
        text(' ');
        if (s.npc.av30.daysa <= 3) {
          text(' ');
          if (t.ran3 === 1) {
            text("You bro. I have so many plans for our new empire. Let's sit.");
          }
          text(' ');
          if (t.ran3 === 2) {
            text(
              "Bro, you're so Rad. Thanks, man. So… Let's get this show on the road. With that, I mean the bro crew. How we gonna conquer Ikaanos together (laughter).",
            );
          }
          text(' ');
          if (t.ran3 === 3) {
            text(
              "I'm so happy you wanted my expertise, man. I feel really welcome here. You got The Budman now, dude.",
            );
          }
          text(' ');
        } else {
          text(' ');
          if (t.ran3 === 1) {
            text('Yo, dude. Rad. Just the two of us. Great!');
          }
          text(' ');
          if (t.ran3 === 2) {
            text('Wow. Some much-needed bro time. Thanks, dude.');
          }
          text(' ');
          if (t.ran3 === 3) {
            text('You fucking rock, my man. ');
            if (s.npc.av30.traitatt >= 99) {
              text("We fucking need this. You've been so busy lately.");
            }
          }
          text(' ');
        }
      });
      text(' ');
    } else if (t.anselhere === true) {
      html(' <strong>Ansel:</strong> ');
      el('em', {}, () => {
        text(' ');
        if (t.ran3 === 1) {
          text('Cool man. Just what I needed. Some food. ');
          if (s.action2 === true) {
            text(
              "Fish? Eh. I'm too used to that. You know I live next to a river, right? Haha, only kidding. Anything goes down Ansel's throat. Oh, fuck. That didn’t sound right.",
            );
          }
          text(' ');
        }
        text(' ');
        if (t.ran3 === 2) {
          if (t.fcs >= 1) {
            text(
              'Eating food while I feed someone else with my cock is the best fucking way to spend your night (laughter)',
            );
          } else {
            text(
              "Okay. This is nice. Although where's tonight's company? (wink) Just kidding. I know I'm not entitled to always taste the goods. ",
            );
          }
          text(' ');
        }
        text(' ');
        if (t.ran3 === 3) {
          if (t.fcs >= 1) {
            text('Thanks for this. You sure know how to serve your brothers, man. ');
          } else {
            text("Ah, nice. I'm starving. Almost, anyway. Thanks, brother.");
          }
        }
        text(' ');
      });
      text(' ');
    } else if (t.spacehere === true) {
      html(' <strong>Space Marine:</strong> ');
      el('em', {}, () => {
        text(' ');
        if (s.back_sold >= 3) {
          text(' Captain? What is this? Am I getting a promotion? ');
          if (t.fcs >= 1) {
            text("(Looks at crawler underneath the table) I'll take the treats in either case (smile).");
          }
          text(' ');
        } else {
          text(' ');
          if (t.ran3 === 1) {
            text("What's this? Oh. Nice. You wanted to discuss something special?");
          }
          text(' ');
          if (t.ran3 === 2) {
            text('Ah. Food. Thanks. Why all this? You want to discuss some strategies?');
          }
          text(' ');
          if (t.ran3 === 3) {
            text("Is this a strategy meeting? I'll take the food in either case.");
          }
          text(' ');
        }
        text(' ');
      });
      text(' ');
    } else if (t.ariahere === true) {
      html(' <strong>Aria:</strong> ');
      el('em', {}, () => {
        text(' ');
        if (s.npc.av11.daysa <= 3) {
          text(' ');
          if (t.ran3 === 1) {
            text('What are you trying to do? Seriously?');
          }
          text(' ');
          if (t.ran3 === 2) {
            text("What's all this? What are your intentions?");
          }
          text(' ');
          if (t.ran3 === 3) {
            text('Ehm. Okay. What does all this mean?');
          }
          text(' ');
        } else {
          text(' ');
          if (s.npc.av11.masterlove >= 50) {
            text(' ');
            if (t.ran3 === 1) {
              text('This is. Great. Thanks.');
            }
            text(' ');
            if (t.ran3 === 2) {
              text("I would lie if I said I wasn't hungry.");
            }
            text(' ');
            if (t.ran3 === 3) {
              text('Are we celebrating something? ');
            }
            text(' ');
          } else {
            text(' ');
            if (t.ran3 === 1) {
              text('I… I don’t see why we have to do this?');
            }
            text(' ');
            if (t.ran3 === 2) {
              text('Ehm. Okay. I can sit through this. No worries.');
            }
            text(' ');
            if (t.ran3 === 3) {
              text('Ehm. Alright. Thanks, I guess.');
            }
            text(' ');
          }
          text(' ');
        }
      });
      text(' ');
    } else if (t.adorahere === true) {
      html(' <strong>Adora:</strong> ');
      el('em', {}, () => {
        text(' ');
        if (s.back_slave >= 3 && t.daysa <= 3) {
          text(' ');
          if (t.ran3 === 1) {
            text('This is very nice, Master. We have to properly inaugurate the dinner table in our new home.');
          }
          text(' ');
          if (t.ran3 === 2) {
            text(
              'I just finished the laundry, Sir. This is indeed a welcoming treat. So much to do at this new place of ours.',
            );
          }
          text(' ');
          if (t.ran3 === 3) {
            text("What a nice initiative, Master. I'm still getting used to this place. It's so big.");
          }
          text(' ');
        } else {
          text(' ');
          if (t.ran3 === 1) {
            text('Thank you, Sir. Much… Much appreciated.');
          }
          text(' ');
          if (t.ran3 === 2) {
            text('Thanks for inviting me, Master. This is great.');
          }
          text(' ');
          if (t.ran3 === 3) {
            if (t.willpower <= 49) {
              text('Are you sure you don’t want me to serve you instead? Thanks anyway, Master.');
            } else {
              text('This will be so good. I deserve this. Adora really deserved this (smile).');
            }
          }
          text(' ');
        }
        text(' ');
      });
      text(' ');
    } else if (t.michhere === true) {
      html(' <strong>Michelle:</strong> ');
      el('em', {}, () => {
        text(' ');
        if (s.npc.av6.daysa <= 3) {
          text(' ');
          if (t.ran3 === 1) {
            text('Wow. Spoiling the new girl? I love it!');
          }
          text(' ');
          if (t.ran3 === 2) {
            text('Laundry gruel or feast? I pick the second. Thanks!');
          }
          text(' ');
          if (t.ran3 === 3) {
            text('This is wonderful. Thank you! I need all the niceness I can get after what I went through.');
          }
          text(' ');
        } else {
          text(' ');
          if (t.ran3 === 1) {
            text("You're very generous! Thanks.");
          }
          text(' ');
          if (t.ran3 === 2) {
            text('Wow. Another dinner? Nice. ');
          }
          text(' ');
          if (t.ran3 === 3) {
            text("Just the two of us? Alright. Let's see what this leads.");
          }
          text(' ');
        }
      });
      text(' ');
    } else if (t.dakhere === true) {
      html(' <strong>Dakota:</strong> ');
      el('em', {}, () => {
        text(' ');
        if (s.npc.av16.daysa <= 3) {
          text(' ');
          if (t.ran3 === 1) {
            text("Haha. Wonderful. I bet Aimee's sitting all alone moping in her derelict house tonight. ");
          }
          text(' ');
          if (t.ran3 === 2) {
            text("Aimee should see this. Wow. I'm getting spoiled.");
          }
          text(' ');
          if (t.ran3 === 3) {
            text('You like spoiling your new sweethearts like this (smile)?');
          }
          text(' ');
        } else {
          text(' ');
          if (t.ran3 === 1) {
            text("I'll get fat. But it's okay. We can do some workout tomorrow.");
          }
          text(' ');
          if (t.ran3 === 2) {
            text('Oh, you wanna fatten me up? Haha. Okay!');
          }
          text(' ');
          if (t.ran3 === 3) {
            text('Wow, you really do like to spoil me!');
          }
          text(' ');
        }
        text(' ');
      });
      text(' ');
    } else if (t.girlid === 51) {
      html(' <strong>Louisiana:</strong> ');
      el('em', {}, () => {
        text(' ');
        if (t.ran3 === 1) {
          text('This room. It carries so many memories. Some feel like distant dreams.');
        }
        text(' ');
        if (t.ran3 === 2) {
          text('Ah. Your family has produced a long lineage of gentlemen.');
        }
        text(' ');
        if (t.ran3 === 3) {
          text("I like dinners at home. They're so relaxed. Far from the buzz of The Orient or The Golden Dragon.");
        }
        text(' ');
      });
      text(' ');
    } else {
      text('  ');
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.ran3 === 1) {
          text('Ah. Nice initiative. This was well-needed!');
        }
        text(' ');
        if (t.ran3 === 2) {
          text("Oh, what's all this? ");
        }
        text(' ');
        if (t.ran3 === 3) {
          text('Interesting. ');
          if (s.action2 === true) {
            text("What's that? Fish?");
          } else {
            text('Ah. Meat. Did you read my mind?');
          }
        }
        text(' ');
      });
      text(' ');
    }
    text(' ');
  }
  text('  ');
  if (t.inigame === true) {
    text('  ');
    t.ranbig = random(1, 5);
    text(' ');
    if (t.lovhere === true && t.ranbig <= 2) {
      html(' <strong>Lovisa:</strong> ');
      el('em', {}, () => {
        text(' ');
        if (t.ran3 === 1) {
          text(
            'Ah. This one. I think Tori talked about it when we were younger. She was all into games! Or is. Sorry.',
          );
        }
        text(' ');
        if (t.ran3 === 2) {
          text(
            'I remember this one. Mr. Robert also had an ENSYS unit but he didn’t want us kids to play it too much. He said it would make our eyes square-shaped.',
          );
        }
        text(' ');
        if (t.ran3 === 3) {
          text("Oh… This one's really scary. ");
        }
        text(' ');
      });
      text(' ');
    } else if (t.budhere === true && t.ranbig <= 4) {
      html(' <strong>Bud:</strong> ');
      el('em', {}, () => {
        text(' ');
        if (t.ran2 === 1) {
          text("Yo, bro. This one's sweet! ");
        }
        text(' ');
        if (t.ran2 === 2) {
          text('Shiiiit… This is better than eating mushrooms, dude.');
        }
        text(' ');
        if (t.ran2 === 3) {
          text(
            "Now watch the Budman fly. I rule at this game. Too bad my stupid uncle won't invest in a piece like this. ",
          );
        }
        text(' ');
        if (t.ran2 === 4) {
          text('Buckle up for The Budman. Here comes the reaper.');
        }
        text(' ');
        if (t.ran2 === 5) {
          text("I'll rule tonight, bros!");
        }
        text(' ');
      });
      text(' ');
    } else if (t.anselhere === true && t.ranbig <= 2) {
      html(' <strong>Ansel:</strong> ');
      el('em', {}, () => {
        text(' ');
        if (t.ran3 === 1) {
          text('This is really wild, brother. Look at the graphics.');
        }
        text(' ');
        if (t.ran3 === 2) {
          text("I'll pick this one. Lewding up the game is never wrong.");
        }
        text(' ');
        if (t.ran3 === 3) {
          text('I could spend days with a machine like this. Wow.');
        }
        text(' ');
      });
      text(' ');
    } else if (t.spacehere === true) {
      html(' <strong>Space Marine:</strong> ');
      el('em', {}, () => {
        text(' ');
        if (t.ran3 === 1) {
          text('All systems ready. Locked on target!');
        }
        text(' ');
        if (t.ran2 === 2) {
          text('Haha. Wow. Wish we had one of these in our barracks.');
        }
        text(' ');
        if (t.ran2 === 3) {
          text('I dunno what to say. This is wild!');
        }
        text(' ');
        if (t.ran2 === 4) {
          text('This will be a great evening. Ha. Simulate life. Interesting.');
        }
        text(' ');
        if (t.ran2 === 5) {
          text('Wow. Shit. This is really cool.');
        }
        text(' ');
      });
      text(' ');
    } else if (t.ariahere === true && t.ranbig >= 3) {
      html(' <strong>Aria:</strong> ');
      el('em', {}, () => {
        text(' ');
        if (t.ran3 === 1) {
          if (s.npc.av11.willpower >= 20) {
            text(
              "This is one of the crystals defining our city's complete decadence. Who even makes machines like these?",
            );
          } else {
            text('Wow. Look at that guy!');
          }
        }
        text(' ');
        if (t.ran3 === 2) {
          text("This is intense. Almost too intense. But I can't keep my eyes away.");
        }
        text(' ');
        if (t.ran3 === 3) {
          text('That guy. In the game. He looks exactly like one of my old rebel friends.');
        }
        text(' ');
      });
      text(' ');
    } else if (t.michhere === true) {
      html(' <strong>Michelle:</strong> ');
      el('em', {}, () => {
        text(' ');
        if (t.ran3 === 1) {
          text(
            'I didn’t know these machines still existed. The kids at The Academy always talked about them like they were ancient lost artifacts or something.',
          );
        }
        text(' ');
        if (t.ran3 === 2) {
          text('Wow. This is so rad! ');
        }
        text(' ');
        if (t.ran3 === 3) {
          text('Oh, Rad! Look at the graphics!');
        }
        text(' ');
      });
      text(' ');
    } else if (t.dakhere === true && t.ranbig <= 2) {
      html(' <strong>Dakota:</strong> ');
      el('em', {}, () => {
        text(' ');
        if (t.ran3 === 1) {
          text("Wow. Aimee should see this. Too bad she's the most un-Rad person in Ikaanos.");
        }
        text(' ');
        if (t.ran3 === 2) {
          text(
            "Aimee would've spanked my ass if I'd ever suggest getting one of these. She doesn’t like distractions.",
          );
        }
        text(' ');
        if (t.ran3 === 3) {
          text('Rad! This game looks really cool.');
        }
        text(' ');
      });
      text(' ');
    } else {
      html('  <strong>Guest:</strong> ');
      el('em', {}, () => {
        text(' ');
        if (t.ran3 === 1) {
          if (s.gamez === 3) {
            text('Shit. Space Ball. This is supposed to be THE game.');
          } else {
            text('Wow. Looks cool! What is this?');
          }
        }
        text(' ');
        if (t.ran3 === 2) {
          if (s.gamez === 5) {
            text('Adventure games. I absolutely love it.');
          } else {
            text("Cool. I'm gonna enjoy this.");
          }
        }
        text(' ');
        if (t.ran3 === 3) {
          if (s.gamez === 1) {
            text("I'm gonna beat your ass, ");
            show(s.pcFirstName, '$pcFirstName');
            text('. Be so sure.');
          } else {
            text('Wow. This is a really cool game.');
          }
        }
        text(' ');
      });
      text(' ');
    }
    text('  ');
  }
  text('  ');
  if (t.partyini === true) {
    text(' ');
    t.ranbig = random(1, 5);
    text(' ');
    if (t.lovhere === true && t.ranbig <= 1) {
      html(' <strong>Lovisa:</strong> ');
      el('em', {}, () => {
        text(' ');
        if (t.ran3 === 1) {
          text('Oh. Parties. They always make me so nervous.');
        }
        text(' ');
        if (t.ran3 === 2) {
          text("Wow. Exciting! I'll be sitting in the couch if you don’t mind.");
        }
        text(' ');
        if (t.ran3 === 3) {
          text(
            "Thank you for inviting me. Sorry if I appear distracted at times. I've never been able to act… natural during parties. ",
          );
        }
        text(' ');
      });
      text(' ');
    } else if (t.budhere === true && t.ranbig <= 4) {
      html(' <strong>Bud:</strong> ');
      el('em', {}, () => {
        text(' ');
        if (t.ran3 === 1) {
          show(s.pcFirstName, '$pcFirstName');
          text("! You're my kind of dude, man! Now let's kick some party ass! ");
          if (t.anselhere === true) {
            text('We got the bro gang here. Yo, Ansie! Party time!');
            t.anselres = true;
          }
        }
        text(' ');
        if (t.ran3 === 2) {
          text("Hey, my man, this is just how I like my tunes. Didn't know we were so synched, bro.");
        }
        text(' ');
        if (t.ran3 === 3) {
          text("Bro. We're so synched. These are my favorite tunes.");
        }
        text(' ');
      });
      text(' ');
      if (t.anselres === true) {
        html('<br><br><strong>Ansel:</strong> ');
        el('em', {}, () => {
          text(' ');
          if (t.ran4 === 1) {
            text('Chill the fuck down, boy!');
          }
          text(' ');
          if (t.ran4 === 2) {
            text('Yeah, yeah, whatever, Bud. Thanks for inviting me, ');
            show(s.pcFirstName, '$pcFirstName');
            text(". I'll never forget it!");
          }
          text(' ');
          if (t.ran4 >= 3) {
            text("Eh, yeah. I fucking know you fucking dork. I'm fucking here, right?");
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
    } else if (t.anselhere === true && t.ranbig <= 2) {
      html(' <strong>Ansel:</strong> ');
      el('em', {}, () => {
        text(' ');
        if (t.ran3 === 1) {
          text('You must come to my tent one day. I owe you a party session for this, ');
          show(s.pcFirstName, '$pcFirstName');
          text('!');
        }
        text(' ');
        if (t.ran3 === 2) {
          text(' ');
          if (s.broway >= 30) {
            text(
              'Thank you for inviting me. Man, this brings back memories. I joined your brother a couple of time, for his "slave sessions". Right here in the living room. Young women, maybe half-a-dozen, chained to the ceiling, gagged, blindfolded. He told his guests "treat these girls like any other snack." Man, that was fun. ',
            );
          } else {
            text('Thanks for inviting me, brother. ');
          }
          text(' ');
        }
        text(' ');
        if (t.ran3 === 3) {
          if (s.broway >= 30) {
            text(
              'Thanks, my friend. Man, this is all fine and everything but you should\'ve seen your brother\'s parties. They were wild. FUCK-ing wild. His party slaves took weeks to recover after an "all-nighter". (Laughter) Your brother was seriously fucked-up. But also a very good friend. Very… Ehm, generous with his goods.',
            );
          } else {
            text("Oh man, I'm gonna suckle this party boob until I pass out.");
          }
          text(' ');
        }
        text(' ');
      });
      text(' ');
    } else if (t.spacehere === true) {
      html(' <strong>Space Marine:</strong> ');
      el('em', {}, () => {
        text(' ');
        if (t.ran3 === 1) {
          text('Fancy! Thanks for inviting a simple soldier like myself.');
        }
        text(' ');
        if (t.ran3 === 2) {
          text('From the humid jungles of Hamah Bay to this. Wow. I do feel I have to say thank you (smile).');
        }
        text(' ');
        if (t.ran3 === 3) {
          text('The city sure beats the jungles, I can tell you that. In so many different ways.');
        }
        text(' ');
      });
      text(' ');
    } else if (t.riflehere === true && t.ranbig >= 3) {
      html(' <strong>Rifle Savant:</strong> ');
      el('em', {}, () => {
        text(' ');
        if (t.ran3 === 1) {
          text("Thank you daddy-Sir for inviting me. I'm very proud to be your friend.");
        }
        text(' ');
        if (t.ran3 === 2) {
          text("D… Does this mean we're friends? Woho!");
        }
        text(' ');
        if (t.ran3 === 3) {
          text("Wow, wait 'til daddy hears about this. Kylie partying with the princes of Emerald City.");
        }
        text(' ');
      });
      text(' ');
    } else if (t.michhere === true) {
      html(' <strong>Michelle:</strong> ');
      el('em', {}, () => {
        text(' ');
        if (t.ran3 === 1) {
          text("Let's get this party started girls! Woho!");
        }
        text(' ');
        if (t.ran3 === 2) {
          text('Yo, ');
          show(s.pcFirstName, '$pcFirstName');
          text(", you're the best!");
        }
        text(' ');
        if (t.ran3 === 3) {
          if (t.adrihere === true) {
            text("Hey, Adri, come, let's sit over here.");
          } else {
            text('(Cute, girlish voice) Party time! Woho!');
          }
        }
        text(' ');
      });
      text(' ');
    } else if (t.dakhere === true && t.ranbig <= 2) {
      html(' <strong>Dakota:</strong> ');
      el('em', {}, () => {
        text(' ');
        if (t.ran3 === 1) {
          text('I don’t mind this. Not at all!');
        }
        text(' ');
        if (t.ran3 === 2) {
          text(
            '(Smile) Promise you won\'t do an Amiee now, okay? A "go to your room, young lady" action? Just kidding. This will be so fun!',
          );
        }
        text(' ');
        if (t.ran3 === 3) {
          text("Wow, I'm gonna enjoy this. Payback for my awesome 18th birthday (wink)?");
        }
        text(' ');
      });
      text(' ');
    } else {
      html('  <strong>Guest:</strong> ');
      el('em', {}, () => {
        text(' ');
        if (t.ran3 === 1) {
          text("Let's party, guys!");
        }
        text(' ');
        if (t.ran3 === 2) {
          text('Nice. So, where are the drinks?');
        }
        text(' ');
        if (t.ran3 === 3) {
          text("Woho! Let's get this party started!");
        }
        text(' ');
      });
      text(' ');
    }
    text(' ');
  }
  text('   ');
  if (t.xxx === true) {
    text(' ');
    t.ranbig = random(1, 5);
    text(' ');
    if (t.lovhere === true && t.ranbig <= 2) {
      html(' <strong>Lovisa:</strong> ');
      el('em', {}, () => {
        text(' ');
        if (t.ran3 === 1) {
          text('xx');
        }
        text(' ');
        if (t.ran3 === 2) {
          text('xx');
        }
        text(' ');
        if (t.ran3 === 3) {
          text('xx');
        }
        text(' ');
      });
      text(' ');
    } else if (t.budhere === true && t.ranbig <= 4) {
      html(' <strong>Bud:</strong> ');
      el('em', {}, () => {
        text(' ');
        if (t.ran3 === 1) {
          text('xx');
        }
        text(' ');
        if (t.ran3 === 2) {
          text('xx');
        }
        text(' ');
        if (t.ran3 === 3) {
          text('xx');
        }
        text(' ');
      });
      text(' ');
    } else if (t.anselhere === true && t.ranbig <= 2) {
      html(' <strong>Ansel:</strong> ');
      el('em', {}, () => {
        text(' ');
        if (t.ran3 === 1) {
          text('xx');
        }
        text(' ');
        if (t.ran3 === 2) {
          text('xx');
        }
        text(' ');
        if (t.ran3 === 3) {
          text('xx');
        }
        text(' ');
      });
      text(' ');
    } else if (t.spacehere === true) {
      html(' <strong>Space Marine:</strong> ');
      el('em', {}, () => {
        text(' ');
        if (t.ran3 === 1) {
          text('xx');
        }
        text(' ');
        if (t.ran3 === 2) {
          text('xx');
        }
        text(' ');
        if (t.ran3 === 3) {
          text('xx');
        }
        text(' ');
      });
      text(' ');
    } else if (t.ariahere === true && t.ranbig >= 3) {
      html(' <strong>Aria:</strong> ');
      el('em', {}, () => {
        text(' ');
        if (t.ran3 === 1) {
          text('xx');
        }
        text(' ');
        if (t.ran3 === 2) {
          text('xx');
        }
        text(' ');
        if (t.ran3 === 3) {
          text('xx');
        }
        text(' ');
      });
      text(' ');
    } else if (t.michhere === true) {
      html(' <strong>Michelle:</strong> ');
      el('em', {}, () => {
        text(' ');
        if (t.ran3 === 1) {
          text('xx');
        }
        text(' ');
        if (t.ran3 === 2) {
          text('xx');
        }
        text(' ');
        if (t.ran3 === 3) {
          text('xx');
        }
        text(' ');
      });
      text(' ');
    } else if (t.dakhere === true && t.ranbig <= 2) {
      html(' <strong>Dakota:</strong> ');
      el('em', {}, () => {
        text(' ');
        if (t.ran3 === 1) {
          text('xx');
        }
        text(' ');
        if (t.ran3 === 2) {
          text('xx');
        }
        text(' ');
        if (t.ran3 === 3) {
          text('xx');
        }
        text(' ');
      });
      text(' ');
    } else {
      html('  <strong>Guest:</strong> ');
      el('em', {}, () => {
        text(' ');
        if (t.ran3 === 1) {
          text('xx');
        }
        text(' ');
        if (t.ran3 === 2) {
          text('xx');
        }
        text(' ');
        if (t.ran3 === 3) {
          text('xx');
        }
        text(' ');
      });
      text(' ');
    }
    text(' ');
  }
}
