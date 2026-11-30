// Migrated from Twine passage "Suggest".
import { el, html, random, s, setup, show, t, text } from '../../api';

export const meta = { name: 'Suggest', tags: [] };

export default function p_Suggest() {
  s.suggestroll = random(1, 7);
  text(' ');
  s.descroll = random(1, 3);
  text(' ');
  s.descroll2 = random(1, 3);
  text(' ');
  t.ran = random(1, 5);
  text(' ');
  if (s.normsuggest) {
    text(' ');
    if (s.gotoanal) {
      text(' ');
      if (s.descroll === 1) {
        text('You take a few seconds to marvel at ');
        show(s.girlnames, '$girlnames');
        text(' hips and ');
        if (s.age <= 19) {
          text('slender');
        } else {
          text('other feminine');
        }
        text(' features before asking:');
      }
      text(' ');
      if (s.descroll === 2) {
        text('You gaze into ');
        show(s.girlnames, '$girlnames');
        text(' eyes and ask:');
      }
      text(' ');
      if (s.descroll === 3) {
        text('You ask ');
        show(s.girlname, '$girlname');
        text(' with a soft, passionate voice:');
      }
      html('<br><br>');
      if (s.suggestroll === 1) {
        text(' ');
        el('em', {}, () => {
          if (s.wsex >= 1) {
            text('Hey. Dear wife.');
          }
          text(
            "You're not a girl who'd say no to some lovemaking, right? I'd like to take you anally, and I can make it really nice for you too, if you just trust me!",
          );
        });
      }
      text(' ');
      if (s.suggestroll === 2) {
        el('em', {}, () => {
          text('Are you in the mood for sex, ');
          show(s.girlname, '$girlname');
          text("? You know, I've been thinkin' about that cute, little tushy of yours all ");
          if (s.daycount <= 100 && s.daycount >= 60) {
            text('morning');
          } else {
            text('day');
          }
          text('. And I promise I’ll make it really special, if you wanna try! ');
          if (s.wsex >= 1) {
            text('We could hit the coffee house later if you want to?');
          }
          text(' ');
        });
      }
      text(' ');
      if (s.suggestroll === 3) {
        text(' ');
        el('em', {}, () => {
          text('Would you like to have sex with me');
          if (s.wsex >= 1) {
            text(', wife');
          }
          text("? I was thinking about trying anal. I will make it so nice for you, I promise! I'm really good at it.");
        });
      }
      text(' ');
      if (s.suggestroll === 4) {
        text(' ');
        el('em', {}, () => {
          text('You wanna try some anal sex, ');
          show(s.girlname, '$girlname');
          text('? That ');
          if (s.body <= 2) {
            text('little');
          }
          text(" tushy looks like it would enjoy takin' a cock if you'd just let it!");
        });
      }
      text(' ');
      if (s.suggestroll === 5) {
        html(
          ' <em>' +
            "I'll be really good to you if you'd let me taste that beautiful ass of yours. What do you say? A quick one? I've heard that it's the best way if you wanna come fast.</em>",
        );
      }
      text(' ');
      if (s.suggestroll === 6) {
        html(
          '<em>' +
            "I promise we'll do something nice soon if we could have anal together. I'll owe you one, okay? Not to put any pressure on you, though.</em>",
        );
      }
      text(' ');
      if (s.suggestroll === 7) {
        el('em', {}, () => {
          if (s.age <= 18) {
            text(
              "How about some anal sex? I know you're young and a bit… tight down there, but still. I promise I'll take it easy.",
            );
          } else {
            text(
              "You know what I wanna do? Fuck you in the ass. It's okay to say no… But I'll make sure you'll enjoy it too. What do you say?",
            );
          }
        });
      }
      text(' ');
    }
    text(' ');
    if (s.gotooral) {
      text(' ');
      if (s.descroll === 1) {
        text('You stare hungrily at ');
        show(s.girlnames, '$girlnames');
        text(' mouth while asking:');
      }
      text(' ');
      if (s.descroll === 2) {
        text('You stroke ');
        show(s.girlname, '$girlname');
        text(' passionately over her shoulders while asking:');
      }
      text(' ');
      if (s.descroll === 3) {
        text('You smile passionately at ');
        show(s.girlname, '$girlname');
        text(' and ask her:');
      }
      html('<br><br>');
      if (s.promisedoral !== true) {
        text(' ');
        if (s.suggestroll === 1) {
          el('em', {}, () => {
            text(
              "You know what would make me happy right now? A blowjob. That’d really make my day perfect. I'm not forcing you in any way, but wow, that ",
            );
            if (s.body <= 2) {
              text('little');
            } else {
              text('sweet');
            }
            text(' mouth of yours would blow me away. Literally.');
          });
        }
        text(' ');
        if (s.suggestroll === 2) {
          el('em', {}, () => {
            text(
              "You know what… It would be so awesome if you could take my cock in your mouth and give me a proper blowjob. How about that? I'd owe you one. ",
            );
            if (s.girlid === 16) {
              text("We began something in that alley behind your sister's that we haven’t properly finished.");
            }
            text(' ');
          });
        }
        text(' ');
        if (s.suggestroll === 3) {
          html('<em>Those lips of yours are so wonderful. How about using them on me? By giving me a blowjob?</em>');
        }
        text(' ');
        if (s.suggestroll === 4) {
          html("<em>If you go down on me, I'll give you a nice gift. I’d really appreciate it.</em>");
        }
        text(' ');
        if (s.suggestroll === 5) {
          el('em', {}, () => {
            text("Hey. Could you go down on me? I'd really like that.");
            if (s.girlid === 16) {
              text('Like you used to do in that alley down in Stokke Hills?');
            }
            text(' ');
          });
        }
        text(' ');
        if (s.suggestroll === 6) {
          el('em', {}, () => {
            text('Hey, ');
            show(s.girlname, '$girlname');
            text(", could you give me a blowjob? I promise I'll make it up to you. ");
            if (s.masterage >= 46) {
              text('This old coot would really appreciate it.');
            }
          });
        }
        text(' ');
        if (s.suggestroll === 7) {
          el('em', {}, () => {
            text("I'd be so happy if you'd give me a blowjob. What do you say? ");
            if (s.girlid === 16) {
              text('I know oral sex still excites you, Dakky. (smile)');
            }
            text(' ');
          });
        }
        text(' ');
      } else {
        html(" <em> Alright, I'm ready for that blowjob you promised me. </em> ");
      }
      text(' ');
    }
    text(' ');
    if (s.gotopussy) {
      text(' ');
      if (s.descroll === 1) {
        text('You stroke ');
        show(s.girlname, '$girlname');
        text(' carefully over her hips before asking:');
      }
      text(' ');
      if (s.descroll === 2) {
        text('You try to sound as lenient and passionate as possible when asking:');
      }
      text(' ');
      if (s.descroll === 3) {
        text('You ask ');
        show(s.girlname, '$girlname');
        text(', using careful and considerate words:');
      }
      html('<br><br>');
      if (s.specialpussysex !== true) {
        text(' ');
        if (s.suggestroll === 1) {
          html(
            '<em>' +
              'Hey, how about hitting the sack? You and I. Together… naked… fucking. It will be so nice, I promise! What do you say?</em>',
          );
        }
        text(' ');
        if (s.suggestroll === 2) {
          html(
            "<em>Hey, would you like to have sex with me? I promise you'll enjoy it.</em><br><br>" +
              'You smile confidently at the girl while your words sink in. ',
          );
        }
        text(' ');
        if (s.suggestroll === 3) {
          el('em', {}, () => {
            text('Hey, ');
            show(s.girlname, '$girlname');
            text(", how about hitting the bed with me? I promise you'll enjoy it. ");
            if (
              s.masterage >= 46 &&
              s.age <= 19 &&
              s.masterlove <= 49 &&
              setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 19
            ) {
              text('This old coot would really appreciate the warmth of a fresh, teenage body right now. ');
              if (s.wsex >= 1) {
                text('You have chosen to become my wife after all!');
              }
            }
            text(' ');
          });
          html('<br><br>You smile confidently at the girl while your words sink in. ');
        }
        text(' ');
        if (s.suggestroll === 4) {
          el('em', {}, () => {
            if (s.masterage >= 46 && s.masterlove <= 49) {
              text('I hope you don’t mind an old guy asking this, but… Maybe you wanna sleep with me?');
            } else {
              text('Hey, let’s hit the sack and have some nice sex together! What do you say?');
            }
          });
        }
        text(' ');
        if (s.suggestroll === 5) {
          text(' ');
          el('em', {}, () => {
            text("Ohh... you have such a sweet body… It's perfect. ");
            if (s.wsex >= 1) {
              text("I've married the most beautiful girl in Ikaanos.");
            }
            text(' Maybe you wanna have sex with me?');
          });
        }
        text(' ');
        if (s.suggestroll === 6) {
          el('em', {}, () => {
            text("You'd like to do something naughty with me");
            if (s.wsex >= 1) {
              text(', dear wife');
            }
            text('? How about we hit the sack and have some hot, nice sex together? What do you say?');
          });
        }
        text(' ');
        if (s.suggestroll === 7) {
          el('em', {}, () => {
            text('You wanna sleep with me? ');
            if (s.wsex >= 1) {
              text("We should make ourselves busy now that we're married and all.");
            }
            text('  ');
          });
          html('<br><br>You smile confidently at the girl while your straight-forward words sink in. ');
        }
        text(' ');
      } else {
        html(" <em> How about that sex we discussed earlier? I'm ready! </em> ");
      }
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.domsuggest === true) {
    text(' ');
    if (s.gotoanal) {
      text(' ');
      if (s.descroll === 1) {
        text("You're not even looking at ");
        show(s.girlname, '$girlname');
        text(' when you command her:');
      }
      text(' ');
      if (s.descroll === 2) {
        text('You speak to ');
        show(s.girlname, '$girlname');
        text(' in a demeaning tone:');
      }
      text(' ');
      if (s.descroll === 3) {
        text('You grab one of ');
        show(s.girlnames, '$girlnames');
        text(' buttocks and utter determinedly:');
      }
      html('<br><br>');
      el('em', {}, () => {
        text(' ');
        if (t.npc.girlid === 1) {
          text(' ');
          if (t.ran === 1) {
            text(
              'You know that cute Scandi ass of yours has been in my thoughts all day. Time to do something about it. Follow me! ',
            );
          }
          text(' ');
          if (t.ran === 2) {
            text("You're my favorite ");
            show(t.callit, '_callit');
            text(', Lovisa. Time to bend over and spread ');
            if (s.descroll === 3) {
              text('these');
            } else {
              text('your');
            }
            text(' butt-checks in appreciation.');
          }
          text(' ');
          if (t.ran === 3) {
            text('Hey, ');
            if (t.npc.age <= 24) {
              text('young lady');
            } else {
              text('Lovisa');
            }
            text("! Follow me. We're gonna explore that cute ass of yours.");
          }
          text(' ');
          if (t.ran === 4) {
            text('It\'s time to do perform your real "maidly" services. With your butt stretched out! This way.');
          }
          text(' ');
          if (t.ran === 5) {
            text('I feel like I wanna bury my manhood in ');
            if (s.descroll === 3) {
              text('this');
            } else {
              text('that');
            }
            text(' tight ass of yours. Come with me.');
          }
          text(' ');
        } else if (t.npc.girlid === 2 && t.npc.status <= 4) {
          text(' ');
          if (t.ran === 1) {
            if (s.descroll === 3) {
              text('This');
            } else {
              text('That');
            }
            text(' raider ass of yours is going to get a real treatment. Follow me.');
          }
          text(' ');
          if (t.ran === 2) {
            text('I feel like fucking some raider ass. This way, ');
            show(t.callit, '_callit');
            text('.');
          }
          text(' ');
          if (t.ran === 3) {
            text('Time to spread ');
            if (s.descroll === 3) {
              text('these');
            } else {
              text('your');
            }
            text(' buttchecks in the bedroom, raider. Come with me.');
          }
          text(' ');
          if (t.ran === 4) {
            text("That saucy face of yours is gonna taste my sauce – after I've fucked you in the ass. Let's go.");
          }
          text(' ');
          if (t.ran === 5) {
            text("Follow me. We're gonna explore ");
            if (s.descroll === 3) {
              text('this');
            } else {
              text('that');
            }
            text(' tight, raider ass of yours. Follow me. Now!');
          }
          text(' ');
        } else if (t.npc.girlid === 11) {
          text(' ');
          if (s.quest_aria <= 19) {
            text(' ');
            if (t.ran === 1) {
              text(
                'You know I\'m actually obliged to punish your rebel ass, Aria. So… We\'re gonna have a "special" session you and I. Follow me!',
              );
            }
            text(' ');
            if (t.ran === 2) {
              text("It's time for your punishment, rebel. This time you'll feel your sins in the ass (laughter).");
            }
            text(' ');
            if (t.ran === 3) {
              text("I feel like your ass needs a punishment. And I'm not talking about a spanking. Follow me.");
            }
            text(' ');
            if (t.ran === 4) {
              text("It's assfucking time, Aria. You probably know the drill by now. Follow me.");
            }
            text(' ');
            if (t.ran === 5) {
              text("I want you and your rebel ass in my bedroom in two minutes. Let's go.");
            }
            text(' ');
          } else if (s.quest_aria <= 98) {
            text(' ');
            if (t.ran === 1) {
              text("I feel like fucking some Chancellor ass (laughter). This is my house, not the palace. Let's go.");
            }
            text(' ');
            if (t.ran === 2) {
              text("I feel I need to loosen up that tight chancellor's ass of yours, Aria. Let's go!");
            }
            text(' ');
            if (t.ran === 3) {
              text("Hey, I want a good assfuck for all the nice things I've done for you. Let's go.");
            }
            text(' ');
            if (t.ran === 4) {
              text(
                "Good for me those bodyguards of yours are outside the gates. You're gonna scream out loud when I ram that tight ass of yours. Now! Follow me!",
              );
            }
            text(' ');
            if (t.ran === 5) {
              text(
                "I can almost sense how that tight ass of yours is begging for a good fuck. I'm gonna give what it wants. Follow me!",
              );
            }
            text(' ');
          } else {
            text(' ');
            if (t.ran === 1) {
              text("That ass of yours won't rest just because your back from USS Seneca. Follow me.");
            }
            text(' ');
            if (t.ran === 2) {
              text("Swallow! You're gonna serve me with your ass. Follow me.");
            }
            text(' ');
            if (t.ran === 3) {
              text('I feel like training that ass of yours. Orders from Miss Adler herself. Come with me.');
            }
            text(' ');
            if (t.ran === 4) {
              text('This way, Swallow. Your ass is gonna get a really good pounding.');
            }
            text(' ');
            if (t.ran === 5) {
              text(
                'I don’t want to disappoint Miss Adler – I keep my promises. Time to stretch those ass-cheeks of yours. Come with me.',
              );
            }
            text(' ');
          }
          text(' ');
        } else if (t.npc.status <= 1) {
          text(' ');
          if (t.ran === 1) {
            text('Come here, slave. I feel like ramming that cute ass of yours.');
          }
          text(' ');
          if (t.ran === 2) {
            text("Ass-fucking time. Let's go. And I'm only asking once!");
          }
          text(' ');
          if (t.ran === 3) {
            text("I feel it's time to give that ass of yours another round. Follow me. Now!");
          }
          text(' ');
          if (t.ran === 4) {
            if (s.descroll !== 3) {
              text('Stick that butt out');
            } else {
              text("This piece here's gonna get something hard");
            }
            text(", I'm gonna fuck ");
            if (s.body <= 2) {
              text('your little ass');
            } else {
              text('your cute ass');
            }
            text('! Come with me. ');
            if (t.npc.cumass >= t.npc.cumpussy + 20) {
              text("You're gonna be my ");
              if (t.npc.body <= 2) {
                text('little');
              }
              text(' anal princess ');
              if (s.daycount >= 180) {
                text('tonight. I know you like taking it in the ass.');
              } else {
                text('today. We have to keep training that ass of yours.');
              }
            } else {
              text('I wanna fuck you in the ass.');
            }
            text(' ');
          }
          text(' ');
          if (t.ran === 5) {
            text(" Come with me, slave. I'm gonna fuck ");
            if (s.descroll !== 3) {
              text('that');
            } else {
              text('this');
            }
            text(
              " nice little tushy of yours. And I'm gonna do it long and hard. You're still gonna feel it tomorrow. ",
            );
          }
          text(' ');
        } else if (t.npc.status === 2) {
          text(' ');
          if (t.ran === 1) {
            text("Drop what you're doing and follow me. I feel like I wanna pound some ass.");
          }
          text(' ');
          if (t.ran === 2) {
            text("Hey! It's time to perform your duties. Take that ass of yours and follow me. ");
            if (t.npc.cumass >= t.npc.cumpussy + 20) {
              text("We both know you're my special anal princess.");
            } else {
            }
            text(' ');
          }
          text(' ');
          if (t.ran === 3) {
            text('Look at ');
            if (s.descroll === 3) {
              text('this');
            } else {
              text('that');
            }
            text(
              " sweet ass of yours. I think it's begging for a good pounding. Drop what you're doing and follow me. ",
            );
          }
          text(' ');
          if (t.ran === 4) {
            if (s.descroll === 3) {
              text('This');
            } else {
              text('That');
            }
            text(' ass of yours is the most precious thing I own. Time to put it to use. Follow me!');
          }
          text(' ');
          if (t.ran === 5) {
            text('Hey! ');
            if (s.descroll === 3) {
              text('This ass of yours…');
            } else {
              text('That nice piece of ass you have…');
            }
            text(" I wanna put it to use. Drop what you're doing and follow me.");
          }
          text(' ');
        } else if (t.npc.status === 3) {
          text(' ');
          if (t.ran === 1) {
            text(
              'Serving me is your most sacred duty. That also means serving me with your body. Follow me. I wanna taste that ass of yours.',
            );
          }
          text(' ');
          if (t.ran === 2) {
            text(
              'Moons, just looking at you makes my hardon intolerable. I believe serving me with your body, and especially with your ass, is part of our agreement, right?',
            );
          }
          text(' ');
          if (t.ran === 3) {
            text("Drop what you're doing and come with me, servant. If you still want a job.");
          }
          text(' ');
          if (t.ran === 4) {
            text(
              "Hey. This job's pretty important for you, right? Well, then, I feel you need to show just how important it is by servicing your landlord. Especially with that cute ass of yours.",
            );
          }
          text(' ');
          if (t.ran === 5) {
            text(
              'If you value your job, drop what you\'re doing and follow me. I think that ass of yours needs a good "job" too.',
            );
          }
          text(' ');
        } else if (t.npc.status <= 5) {
          text(' ');
          if (t.ran === 1) {
            text(
              'Hey, I like tough chicks. And I love prying their asses open. Follow me and show me who your commander is!',
            );
          }
          text(' ');
          if (t.ran === 2) {
            text(
              'Hey! I think the commander here wanna see how much ass-pounding his soldiers can take. Drop those pants and follow me.',
            );
          }
          text(' ');
          if (t.ran === 3) {
            text("I'm paying you way too much, ");
            show(t.girlname, '_girlname');
            text(". I think you have to give it back somehow. With your ass! Follow me. It won't take that long.");
          }
          text(' ');
          if (t.ran === 4) {
            text('Hey! Wow. ');
            if (s.descroll === 3) {
              text('This is one nice piece of ass.');
            } else {
              text('That nice piece of ass…');
            }
            text(" As your commander, I feel it's my right to take advantage of it. Any objections?");
          }
          text(' ');
          if (t.ran === 5) {
            text(
              "(Whisper) Hey. I feel you're a bit lacking in your soldiering skills. All that can be remedied, with your salary intact, if you give me ",
            );
            if (s.descroll === 3) {
              text('this');
            } else {
              text('that');
            }
            text(' nice piece of ass! ');
          }
          text(' ');
        } else if (t.npc.status === 10) {
          text(' ');
          if (t.ran === 1) {
            text("Hey, wifey! It's time to serve your husband – with your ass. Follow me.");
          }
          text(' ');
          if (t.ran === 2) {
            text(
              'Enough of this. I want your ass naked and ready in two minutes. Serving me is part of your sacred duties!',
            );
          }
          text(' ');
          if (t.ran === 3) {
            text(
              "You know there's nothing better than fucking your wife's tight asshole. Leave what you're doing and follow me! ",
            );
          }
          text(' ');
          if (t.ran === 4) {
            text("Wife! Leave what you're doing and follow me. Your ass is getting what it deserves.");
          }
          text(' ');
          if (t.ran === 5) {
            text("Hey! Time to serve your husband. Let's go. Leave all that!");
          }
          text(' ');
        } else {
          text(' ');
          if (t.ran === 1) {
            text("I'm gonna take you in the ass. Get ready.");
          }
          text(' ');
          if (t.ran === 2) {
            text("I want to take you in the ass. Let's go! This way.");
          }
          text(' ');
          if (t.ran >= 3) {
            text(" It's time to perform your duties");
            if (s.body === 1) {
              text(' young girl');
            }
            text(". I'm gonna fuck you in the ass and you'll appreciate every second of it. Come with me! ");
          }
          text(' ');
        }
        text(' ');
      });
      text(' ');
    }
    text(' ');
    if (s.gotooral === true) {
      text(' ');
      if (s.descroll === 1) {
        text('You tap ');
        show(s.girlname, '$girlname');
        text(' over her lips with one of your fingers before exclaiming:');
      }
      text(' ');
      if (s.descroll === 2) {
        text("You're not even looking at ");
        show(s.girlname, '$girlname');
        text(' when telling the girl what you want from her:');
      }
      text(' ');
      if (s.descroll === 3) {
        text('You sound bossy and demeaning when commanding ');
        show(s.girlname, '$girlname');
        text(':');
      }
      html('<br><br>');
      el('em', {}, () => {
        text(' ');
        if (t.npc.girlid === 1 && t.npc.status !== 10) {
          text(' ');
          if (t.ran === 1) {
            text(' ');
            if (s.descroll === 1) {
              text('This cute little');
            } else {
              text('That cute');
            }
            text(' mouth of yours is gonna take my load. Yeah, you heard me, Scandie. This way. ');
          }
          text(' ');
          if (t.ran === 2) {
            text(
              "You got the cutest pair of lips I've ever seen, Lovisa. And those lips are gonna serve me. Right now. This way!",
            );
          }
          text(' ');
          if (t.ran === 3) {
            text(
              "Hey, girl. Drop what you're doing. You're gonna serve me orally and take my load down your gullet. Follow me!",
            );
          }
          text(' ');
          if (t.ran === 4) {
            text("I want those cute lips of yours wrapped around my hardon in two minutes. Let's go!");
          }
          text(' ');
          if (t.ran === 5) {
            text(
              "Hey, Scandie. Let's put those cute lips of yours to good use. Follow me. You're gonna blow my manhood.",
            );
          }
          text(' ');
        } else if (t.npc.girlid === 2) {
          text(' ');
          if (t.ran === 1) {
            text('Alright. Blowjob. Now. Come with me.');
          }
          text(' ');
          if (t.ran === 2) {
            text("Okay, raider! You're gonna blow me. Now! This way.");
          }
          text(' ');
          if (t.ran === 3) {
            text('Rebecca! Those cocky lips of yours is gonna take some REAL cock. This way. Follow me.');
          }
          text(' ');
          if (t.ran === 4) {
            text("Drop what you're doing. You're gonna blow me. This way.");
          }
          text(' ');
          if (t.ran === 5) {
            text("Alright, raider. Drop what you're doing and come with me. You're gonna serve me orally.");
          }
          text(' ');
        } else if (t.npc.girlid === 11) {
          text(' ');
          if (s.quest_aria <= 19 || s.quest_aria >= 99) {
            text(' ');
            if (t.ran === 1) {
              text(
                "Hey, Aria. Part of your contract states that you have to be subjected to daily deepthroat sessions. It's time for one of those (laughter). This way!",
              );
            }
            text(' ');
            if (t.ran === 2) {
              text('I want your naked ass and soft mouth ready in the bedroom in one minute. Got it?');
            }
            text(' ');
            if (t.ran === 3) {
              text("I need a blowjob. Drop what you're doing and follow me!");
            }
            text(' ');
            if (t.ran === 4) {
              text("Hey! The Swallow's gonna swallow my load. Follow me. It's time to give your ");
              if (t.npc.daysa <= 19) {
                text('new');
              }
              text(' master a blowjob.');
            }
            text(' ');
            if (t.ran === 5) {
              text("Aria! You're gonna blow your master's cock. I need to get relieved. Follow me!");
            }
            text(' ');
          } else {
            text(' ');
            if (t.ran === 1) {
              text("I think the Chancellor's mouth need some stuffing. It's been talking all day. ");
            }
            text(' ');
            if (t.ran === 2) {
              text(
                "I know you're still a devoted cock-worshipper deep down, Aria. Follow me, Chancellor. It's time to take your real Master's load!",
              );
            }
            text(' ');
            if (t.ran === 3) {
              text("Chancellor! I'm gonna let you blow my dick. I think you need it. Haha, we both need it! This way!");
            }
            text(' ');
            if (t.ran === 4) {
              text(
                "You might be a Chancellor outside these walls. In here, you're still my slave. Time to get down on your knees and pray to your real master. With your mouth!",
              );
            }
            text(' ');
            if (t.ran === 5) {
              text("Hey! You're gonna blow my cock – and you're gonna enjoy it. This way, Chancellor.");
            }
            text(' ');
          }
          text(' ');
        } else if (t.npc.status <= 1) {
          text(' ');
          if (t.ran === 1) {
            text("Hey! You'll be my official cum dumpster today. I need a blowjob. This way!");
          }
          text(' ');
          if (t.ran === 2) {
            text("Slave! I need a blowjob. One minute. Bedroom! You'll be sorry if you refuse.");
          }
          text(' ');
          if (t.ran === 3) {
            show(t.girlname, '_girlname');
            text(
              '. In one minute, I want you down on your knees, naked and with your mouth open. I need a fucking cum dumpster!',
            );
          }
          text(' ');
          if (t.ran === 4) {
            text(" It's time for you to give me a blowjob. Make that mouth ready. ");
          }
          text(' ');
          if (t.ran === 5) {
            if (t.npc.age <= 19) {
              text(
                "I want that cute, teenage mouth ready in one minute, young lady. You're gonna take and swallow my load.",
              );
            } else {
              text('I need a mouth to take my sticky load. Follow me, convict!');
            }
          }
          text(' ');
        } else if (t.npc.status === 2) {
          text(' ');
          if (t.ran === 1) {
            text("Time to give your Master some head. Follow me. We'll do it in here. Get a move on!");
          }
          text(' ');
          if (t.ran === 2) {
            text('Alright, time to get that mouth of yours busy. In a good, satisfying way. Follow me.');
          }
          text(' ');
          if (t.ran === 3) {
            text('I want those cute slave lips of your wrapped around my cock. Follow me. This way!');
          }
          text(' ');
          if (t.ran === 4) {
            text('Alright, time to get down on your knees, slave. Time to give your Master a good blowjob.');
          }
          text(' ');
          if (t.ran === 5) {
            text('Okay, this way. Time to give your master a blowjob.');
          }
          text(' ');
        } else if (t.npc.status === 3) {
          text(' ');
          if (t.ran === 1) {
            text(" It's time for you to give me a blowjob. Make that mouth ready.");
          }
          text(' ');
          if (t.ran === 2) {
            text('Alright, thrall. Time to put that cute mouth of yours to the test. Follow me.');
          }
          text(' ');
          if (t.ran === 3) {
            text('Okay, servant, I want your "service" someplace else. My cock. Your mouth. Follow me!');
          }
          text(' ');
          if (t.ran === 4) {
            text("Alright, you're gonna blow your boss really good. Follow me. Move! ");
          }
          text(' ');
          if (t.ran === 5) {
            text("Make that cute mouth of yours ready, thrall. It's time to put it to use.");
          }
          text(' ');
        } else if (t.npc.status <= 5) {
          text(' ');
          if (t.ran === 1) {
            html(
              'You know at this house, all servants <strong>serve</strong>' +
                ' their master. In any way possible. And I was thinking you could do it. With ',
            );
            if (s.descroll === 1) {
              text('this nice');
            } else {
              text('your');
            }
            text(' mouth!');
          }
          text(' ');
          if (t.ran === 2) {
            text('Such a waste. ');
            if (s.descroll === 1) {
              text('This');
            } else {
              text('That');
            }
            text(
              " cute little mouth of yours running around without a cock shoved inside it. Let's change that, shall we?",
            );
          }
          text(' ');
          if (t.ran === 3) {
            if (s.descroll === 1) {
              text('This');
            } else {
              text('That');
            }
            text(
              ' nice mouth of yours will have to serve me in other ways too, you know. Wrapped around my cock and licking my ball-sack. Come with me. This way.',
            );
          }
          text(' ');
          if (t.ran === 4) {
            text('Alright, soldier. I think ');
            if (s.descroll === 1) {
              text('these');
            } else {
              text('those');
            }
            text(
              " cute lips of yours should be wrapped around commander's cock instead of doing nothing. Come with me.",
            );
          }
          text(' ');
          if (t.ran === 5) {
            text(
              "Let's put this soldier's mouth to some good use, shall we? I promise I won't discuss wages if you just do as I say.",
            );
          }
          text(' ');
        } else if (t.npc.status === 10) {
          text(' ');
          if (t.ran === 1) {
            text(
              "I can feel that dirty little head of yours has been thinking about your husband's cock all day. I'm gonna stuff it full with manhood. This way, wife!",
            );
          }
          text(' ');
          if (t.ran === 2) {
            text('So, my sweet wife. Gonna put that nice mouth of yours to some use, shall we?');
          }
          text(' ');
          if (t.ran === 3) {
            text('I need a blowjob. Don’t make your husband disappointed.');
          }
          text(' ');
          if (t.ran === 4) {
            text(
              "Alright, I'm gonna get a good blowjob from you and you're not gonna disappoint me, dear wife. Follow me.",
            );
          }
          text(' ');
          if (t.ran === 5) {
            text("It's time to service your husband with ");
            if (s.descroll === 1) {
              text('this');
            } else {
              text('that');
            }
            text(' cute mouth of yours. Follow me!');
          }
          text(' ');
        } else {
          text(' I want your lips around my cock right now. Time to get down on your knees. ');
        }
        text(' ');
      });
      text(' ');
    }
    text(' ');
    if (s.gotopussy === true) {
      text(' ');
      if (s.descroll === 1) {
        text('You look down on ');
        show(s.girlname, '$girlname');
        text(" like she's a domestic pet in need of her master's confirmation:");
      }
      text(' ');
      if (s.descroll === 2) {
        text(
          "You sound bossy and cruel, exclaiming your command like you'd expect nothing else than total compliance:",
        );
      }
      text(' ');
      if (s.descroll === 3) {
        text('You look at ');
        show(s.girlname, '$girlname');
        text(' with a firm, fear-inducing expression and utter:');
      }
      html('<br><br>');
      el('em', {}, () => {
        text(' ');
        if (t.npc.girlid === 1 && t.npc.status !== 10) {
          text(' ');
          if (t.ran === 1) {
            text(' ');
            if (t.npc.age <= 25) {
              text('My sweet Scandie…');
            } else {
              text('Little lady!');
            }
            text(" I'm gonna take you do my bed, and you have nothing to say about it.");
          }
          text(' ');
          if (t.ran === 2) {
            text("Alright, Lovisa, it's time to get that cute body of yours into bed. Follow me.");
          }
          text(' ');
          if (t.ran === 3) {
            text("I want to sleep with you and it's happening right now! Come with me.");
          }
          text(' ');
          if (t.ran === 4) {
            text(
              "You're gonna drop what you were doing and follow me! Come on! This way. You're getting a taste of my manhood.",
            );
          }
          text(' ');
          if (t.ran === 5) {
            text(
              "I wanna screw you so hard, Lovisa. Fuck that tight pussy like it's the last day on Raana. Follo wme.",
            );
          }
          text(' ');
        } else if (t.npc.girlid === 2) {
          text(' ');
          if (t.ran === 1) {
            text(
              "Okay! Follow me. I'm gonna screw that raider cunt so hard you'll be screaming my name in your sleep.",
            );
          }
          text(' ');
          if (t.ran === 2) {
            text("Alright, I'm gonna fuck you really hard. Right now. Come here, raider scum.");
          }
          text(' ');
          if (t.ran === 3) {
            text("Fuck all this. You're coming with me, I wanna screw that tight little cunt of yours really hard.");
          }
          text(' ');
          if (t.ran === 4) {
            text("Alright, Rebecca. It's time to serve your ");
            if (t.npc.daysa <= 29) {
              text('new');
            } else {
            }
            text(' master. With that tight cunt of yours.');
          }
          text(' ');
          if (t.ran === 5) {
            text('Enough of this. I wanna screw you. This way!');
          }
          text(' ');
        } else if (t.npc.girlid === 11) {
          text(' ');
          if (s.quest_aria <= 19 || s.quest_aria >= 99) {
            text(' ');
            if (t.ran === 1) {
              text("I feel like I want to punish you with a good fuck. Let's go. Off to the bedroom young lady!");
            }
            text(' ');
            if (t.ran === 2) {
              text("Enough. I want you in my bed in five seconds. Let's go.");
            }
            text(' ');
            if (t.ran === 3) {
              text("Enough of this. I'm gonna fuck your brains out. Come with me.");
            }
            text(' ');
            if (t.ran === 4) {
              text("Alright, my young rebel leader. I'm gonna fuck your brains out. Come with me.");
            }
            text(' ');
            if (t.ran === 5) {
              text('I feel you deserve a good, hard fuck. This way. Off to the bedroom young lady.');
            }
            text(' ');
          } else {
            text(' ');
            if (t.ran === 1) {
              text('So, I suspect my dear Chancellor wants her brains fucked out? Come with me.');
            }
            text(' ');
            if (t.ran === 2) {
              text('I think I need to fuck you. Really hard. Get you off those high horses.');
            }
            text(' ');
            if (t.ran === 3) {
              text("It's time for a good fuck, Chancellor. Come with me.");
            }
            text(' ');
            if (t.ran === 4) {
              text("I'm gonna fuck you so hard that the space marine corps can hear you up at the palace. Let's go.");
            }
            text(' ');
            if (t.ran === 5) {
              text("Okay, Chancellor. You're getting fucked. Really hard. This way.");
            }
            text(' ');
          }
          text(' ');
        } else if (t.npc.status <= 1) {
          text(' ');
          if (t.ran === 1) {
            text("Alright, slave, you're getting it. Fucked really, really hard. Let's go.");
          }
          text(' ');
          if (t.ran === 2) {
            text(
              "Come with me. It's time to give you a really hard punishment. You're getting rammed by your Master's manhood.",
            );
          }
          text(' ');
          if (t.ran === 3) {
            text('Enough of this. I want to bed you. Come with me, slave.');
          }
          text(' ');
          if (t.ran === 4) {
            text("I feel like I wanna fuck you really hard. And you can't do anything about it! Let's go.");
          }
          text(' ');
          if (t.ran === 5) {
            text("Alright, slave. I'm gonna fuck that tight cunt of yours. Come with me.");
          }
          text(' ');
        } else if (t.npc.status === 2) {
          text(' ');
          if (t.ran === 1) {
            show(t.girlname, '_girlname');
            text(". Follow me. I feel I want to fuck some juicy, tight cunt. And you're the lucky girl.");
          }
          text(' ');
          if (t.ran === 2) {
            text("Alright, you're a really lucky girl today, ");
            show(t.girlname, '_girlname');
            text(". You're getting fucked by your master. Follow me!");
          }
          text(' ');
          if (t.ran === 3) {
            text('Alright ');
            show(s.girlname, '$girlname');
            text(". I want you naked and ready in one minute. You're pussy's getting a taste of its master's hardon.");
          }
          text(' ');
          if (t.ran === 4) {
            text("Damn girl, you really know how to rouse a hardon (laughter). And you're gonna get it. This way!");
          }
          text(' ');
          if (t.ran === 5) {
            text('Damn. I really need a good fuck right now. Follow me! ');
          }
          text(' ');
        } else if (t.npc.status === 3) {
          text(' ');
          if (t.ran === 1) {
            text('Thrall! Enough of all this. Come with me, I wanna screw you.');
          }
          text(' ');
          if (t.ran === 2) {
            text("Let's go and fuck. I think you wanna do it too, really deep down.");
          }
          text(' ');
          if (t.ran === 3) {
            text("Alright, servant. I think we'd both benefit from a really good fuck. I know I would. Come with me.");
          }
          text(' ');
          if (t.ran === 4) {
            if (s.age <= 18) {
              text("It's time to hit the sack, young lady. I wanna work your pussy really good.");
            } else {
              text("Come with me, we're gonna have some nice, violent sex. Right now.");
            }
            text(' ');
          }
          text(' ');
          if (t.ran === 5) {
            text(" I'm really in the mood for a nice fuck. And you'll be the lucky girl who's serving me.");
          }
          text(' ');
        } else if (t.npc.status <= 5) {
          text(' ');
          if (t.ran === 1) {
            text("Alright, soldier! Let's go. I wanna see how much of a good fuck that body of yours can take.");
          }
          text(' ');
          if (t.ran === 2) {
            text('Alright. Female soldiers also have other duties in this household. Get undressed and follow me.');
          }
          text(' ');
          if (t.ran === 3) {
            text('You and I. Bedroom in one minute. You know what awaits you, girl (wry smile).');
          }
          text(' ');
          if (t.ran === 4) {
            text('I think we need to put that little snatch of yours to the test, soldier. Follow me!');
          }
          text(' ');
          if (t.ran === 5) {
            text("You think you can take your commander's hardon? We'll put your cunt to the test. Follow me!");
          }
          text(' ');
        } else if (t.npc.status === 10) {
          text(' ');
          if (t.ran === 1) {
            text('Wife! I want to pound that ');
            if (s.body <= 2) {
              text('little');
            } else {
              text('tight');
            }
            text(' pussy of yours. Come with me and spread your legs! ');
          }
          text(' ');
          if (t.ran === 2) {
            text(' That little pussy of yours is gonna take a pounding from its husband. After you, my dearwife!');
          }
          text(' ');
          if (t.ran === 3) {
            text(
              "Okay. It's time to perform your sacred duties as a wife – service your husband's cock with that smoking body. This way.",
            );
          }
          text(' ');
          if (t.ran === 4) {
            text(
              "We're gonna have some nice time together and you're gonna spread those nice legs of yours for your husband. Right now!",
            );
          }
          text(' ');
          if (t.ran === 5) {
            text(
              "Alright wife, I think it's time we move this over to a more pleasant scenery. What do you say? Well, you don’t have much saying in the matter (laughing).",
            );
          }
          text(' ');
        } else {
          text(" It's time for a good fuck. Follow me! ");
        }
        text(' ');
      });
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.sadisuggest) {
    text(' ');
    if (s.gotoanal) {
      text(' ');
      if (s.descroll === 1) {
        text("Your exclamation is so energetic that you're spitting out droplets of saliva when commanding ");
        show(s.girlname, '$girlname');
        text(':');
      }
      text(' ');
      if (s.descroll === 2) {
        text('You command ');
        show(s.girlname, '$girlname');
        text(' with a loud, fear-inducing voice:');
      }
      text(' ');
      if (s.descroll === 3) {
        text('Your command is cruel, sounding like a judge sentencing a prisoner to corporal punishment: ');
      }
      html('<br><br>');
      if (s.suggestroll === 1) {
        el('em', {}, () => {
          text('Turn over and stick your butt out for your ');
          if (s.wsex >= 1) {
            text('husband');
          } else {
            text('master, slave');
          }
          text(". I'm gonna destroy that ");
          if (s.body === 1) {
            text('little');
          }
          text(" ass of yours. You'll not be able to walk when I'm done with you.");
        });
      }
      text(' ');
      if (s.suggestroll === 2) {
        el('em', {}, () => {
          text('Hey! You know what you are? My ');
          if (s.age <= 18) {
            text('little anal angel that the two moons have gifted to me');
          }
          if (s.age === 19) {
            text('teenage cum-bucket');
          }
          if (s.age >= 20) {
            text('dedicated anal slut');
          }
          text("! I 'm gonna penetrate your ass and dump my load right in there between your buttocks. Come with me!");
        });
      }
      text(' ');
      if (s.suggestroll === 3) {
        el('em', {}, () => {
          text('Spread your butt, ');
          if (s.wsex >= 1) {
            text('wife');
          } else {
            text('slave');
          }
          text(", I’ve decided to take you anally. You're gonna feel this. Come here!");
        });
      }
      text(' ');
      if (s.suggestroll === 4) {
        el('em', {}, () => {
          if (s.age >= 20) {
            text("I'm gonna thrash that fucking ass! Stick it out for your master. Come with me!");
          } else {
            text(
              'That teenage ass of yours is gonna get the pounding of a lifetime! Prepare to cry, girl! Come with me.',
            );
          }
          text(
            " If you behave and stick that ass out all the time, I might dump my load in your mouth when we're done.",
          );
        });
      }
      text(' ');
      if (s.suggestroll === 5) {
        html("<em>This will hurt, bitch! Your ass is gonna burn from pain all night after I'm done with you.</em>");
      }
      text(' ');
      if (s.suggestroll === 6) {
        el('em', {}, () => {
          text("It's time to stick that ass out for your ");
          show(s.callname, '$callname');
          text("! I'm gonna butt-fuck you really hard. Come with me!");
        });
      }
      text(' ');
      if (s.suggestroll === 7) {
        el('em', {}, () => {
          if (s.age <= 18) {
            text("Your little hiney's gonna get the fuck of its life. Follow me, ");
            if (s.wsex >= 1) {
              text('dear wife');
            } else {
              text('slave');
            }
            text('!');
          } else {
            text('I wanna impale that cute butt of yours. Come with me!');
          }
        });
      }
      text(' ');
    }
    text(' ');
    if (s.gotooral) {
      text(' ');
      if (s.descroll === 1) {
        text('You gaze hungrily at ');
        show(s.girlnames, '$girlnames');
        text(' mouth while shouting out your command:');
      }
      text(' ');
      if (s.descroll === 2) {
        text("You're almost screaming out your command:");
      }
      text(' ');
      if (s.descroll === 3) {
        text('Your loud voice ');
        if (s.willpower >= 40) {
          text('almost');
        }
        text(' startles the girl: ');
      }
      html('<br><br>');
      if (s.suggestroll === 1) {
        el('em', {}, () => {
          text('I feel like dumping my load in ');
          if (s.wsex >= 1) {
            text("wife's little");
          } else {
            text('your');
          }
          text(" mouth. You're gonna have my shaft lodged inside your throat for hours! Come with me!");
        });
      }
      text(' ');
      if (s.suggestroll === 2) {
        el('em', {}, () => {
          text("It's time for you to satisfy your ");
          if (s.wsex >= 1) {
            text('husband');
          } else {
            text('master');
          }
          text(
            " with that sweet little mouth. Come on! You'll only have cock in your mind after we're done. That's all you ever need to think about.",
          );
        });
      }
      text(' ');
      if (s.suggestroll === 3) {
        text(' ');
        el('em', {}, () => {
          text(
            "I'm gonna put those lips to work. And if you're not doing your oral duties properly, we'll end this day in the whipping chamber, understood? ",
          );
          if (s.wsex >= 1) {
            text("Just because you're my wife doesn’t mean you're free from preforming your duties.");
          }
          text(' ');
        });
      }
      text(' ');
      if (s.suggestroll === 4) {
        text(' ');
        el('em', {}, () => {
          text('I feel like fucking ');
          if (s.wsex >= 1) {
            text("my wife's ");
          } else {
            text('your');
          }
          text(
            " mouth. Come on! If your chin doesn't touch my balls each time I deepthroat you, I'll whip you really good after we're done, understood?",
          );
        });
      }
      text(' ');
      if (s.suggestroll === 5) {
        el('em', {}, () => {
          text('My ');
          if (s.masterage >= 46) {
            text('old and dirty');
          }
          text(" cock needs some young, sweet lips to clean it. It's time to perform your duties!");
        });
      }
      text(' ');
      if (s.suggestroll === 6) {
        el('em', {}, () => {
          if (s.girlid <= 8) {
            text(
              "Down on your knees and pull out your tongue! I'm gonna dump my load in that cute little mouth of yours!",
            );
          } else {
            html(
              "I'm in the mood for a good throat-fuck. Open that mouth really wide and stick your tongue out. I'm gonna make it bathe in my cum!<em>" +
                '</em>',
            );
          }
        });
      }
      text(' ');
      if (s.suggestroll === 7) {
        el('em', {}, () => {
          if (s.age <= 18) {
            text(
              "I wanna spray my load. And I'm gonna use you, my sweet, little cum-bucket for that. Let's go! Down on your knees.",
            );
          } else {
            text("You're my cum-bucket and I'm gonna use it. Right now. Down on your knees!");
          }
          text(' ');
          if (s.wsex >= 1) {
            text('Yeah! A wife needs to know her place.');
          }
          text(' ');
        });
      }
      text(' ');
    }
    text(' ');
    if (s.gotopussy) {
      text(' ');
      if (s.descroll === 1) {
        text('You exclaim in a loud, cruel voice:');
      }
      text(' ');
      if (s.descroll === 2) {
        text('You scream out your command with a loud, fear-inducing voice:');
      }
      text(' ');
      if (s.descroll === 3) {
        text('You pierce ');
        show(s.girlname, '$girlname');
        text(' with a cruel gaze before screaming out your command:');
      }
      html('<br><br>');
      if (s.suggestroll === 1) {
        el('em', {}, () => {
          text("I'm gonna fuck your pussy raw, ");
          if (s.wsex >= 1) {
            text('dear wife');
          } else {
            text('slave');
          }
          text('! Come with me.');
        });
      }
      text(' ');
      if (s.suggestroll === 2) {
        html(
          '<em>' +
            'Your cunt is mine. Spread your legs and prepare to scream from pain when I fuck you! Follow me!</em>',
        );
      }
      text(' ');
      if (s.suggestroll === 3) {
        el('em', {}, () => {
          text(
            "I'm gonna fuck your filthy little cunt raw. And I'll show no mercy. You're gonna scream! Get over here! ",
          );
          if (s.wsex >= 1) {
            text("A wife's duties are worse than a slave's! Hah!");
          }
        });
      }
      text(' ');
      if (s.suggestroll === 4) {
        el('em', {}, () => {
          text('I want to pound that ');
          if (s.body <= 2) {
            text('little');
          } else {
            text('tight');
          }
          text(' snatch of yours. Come with me and spread your legs! ');
        });
      }
      text(' ');
      if (s.suggestroll === 5) {
        html("<em>I'm gonna ram your little cunt senseless. Let’s go!</em>");
      }
      text(' ');
      if (s.suggestroll === 6) {
        html(
          '<em>' +
            "We're gonna have ourselves a session of screaming together you and I, when I pound your pussy raw. Come on! It's time to perform your duties!</em>",
        );
      }
      text(' ');
      if (s.suggestroll === 7) {
        el('em', {}, () => {
          if (s.age <= 18) {
            text(
              "I'm gonna fuck you. And I can't guarantee that you'll survive this, young lady, cuz' I feel like a fucking stallion ",
            );
            if (s.daycount <= 190 && s.daycount >= 40) {
              text('today');
            } else {
              text('tonight');
            }
            text('!');
          } else {
            text("Come with me. I'm gonna ram your pussy. And I promise this'll hurt!");
          }
        });
      }
      text(' ');
    }
    text(' ');
  }
  text(' ');
  delete s.suggestroll;
  text(' ');
}
