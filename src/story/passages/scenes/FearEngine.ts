// Migrated from Twine passage "FearEngine".
import { el, html, include, random, s, setup, show, t, text } from '../../api';

export const meta = { name: 'FearEngine', tags: [] };

export default function p_FearEngine() {
  include('MainThreatEngine');
  text('  ');
  s.chance += setup.raanaNinaMCSlaveRollBonusV1642(t.npc, 'submission');
  text(' ');
  t.mani = true;
  text(' ');
  t.ran = random(1, 9);
  text(' ');
  if (s.action === 1) {
    text('  ');
    if (s.saidfear !== 2) {
      text(' You decide to instill ');
      show(s.girlname, '$girlname');
      text(" with fear by using subtle words that'll hopefully make ");
      if (t.sex === 0) {
        text('her');
      } else {
        text('him');
      }
      text(' understand ');
      if (t.sex === 0) {
        text('her');
      } else {
        text('his');
      }
      text(' position and teach ');
      if (t.sex === 0) {
        text('her');
      } else {
        text('him');
      }
      html(' to show more gratitude.  <br><br><strong>You:</strong> ');
      el('em', {}, () => {
        text(' ');
        if (t.ran === 1) {
          text(
            "You should be really, really grateful. This place is way better than where you could've ended up if you hadn’t been so lucky. You could've become some raider's fuck-toy, or permanently tied up in a Spheremaster's dungeon, taking cocks 20 hours a day. Remember that next time you have bad thoughts about this place!",
          );
        }
        text(' ');
        if (t.ran === 2) {
          text('Just so you know, ');
          show(s.girlname, '$girlname');
          text('. That ');
          if (s.age <= 19) {
            text('teenage');
          } else {
            text('lovely');
          }
          text(
            " ass of yours could've been the glory hole of fifteen men if you hadn’t been so lucky and ended up here. I'm treating you fairly. I hope you know that. Escape, and I'll hunt you down and sell you to a pack of raiders. Defy me, and I'll have to use my cane. But show me respect and I'll promise you a decent life – way better than many other slaves.",
          );
        }
        text(' ');
        if (t.ran === 3) {
          text(
            "Just so you know – any plans of escaping, defying me or stealing from our coffers will result in severe punishment. I'm talking hundreds of lashes with my belt. Have I made myself clear?",
          );
        }
        text(' ');
        if (t.ran === 4) {
          text('Okay, repetition! Rules at the ');
          show(s.pcLastName, '$pcLastName');
          text(
            " Household are as follows: No running out at night, no snacking outside eating hours, no cocky behavior, always obey your Master's commands and lastly, keep yourself clean. A long, grueling session with my belt awaits those girls who defy my rules. Have I made myself clear?",
          );
        }
        text(' ');
        if (t.ran === 5) {
          text(
            "Do you know what my older brother did to slaves that escaped his household? Have you seen how worn that tree out in my yard is? Around the trunk? Go out and take a closer look. That is where he tied up his slaves and whipped them. And know that I'll follow his example. So, shall we turn the obedience up a notch? What do you say? (evil smile).",
          );
        }
        text(' ');
        if (t.ran === 6) {
          text(
            "I want to see some improvements from you. Okay? Whether you succeed or not doesn’t matter - I'll enjoy it in either case; be it the fruit of your obedience, or the chance to grease my belt with the sweat from your ass. Have I made myself clear?",
          );
        }
        text(' ');
        if (t.ran === 7) {
          show(s.girlname, '$girlname');
          text(
            ', I need you to shape up and start performing your duties like a good girl. You wouldn’t want to spend time under the lash, would you?',
          );
        }
        text(' ');
        if (t.ran === 8) {
          text(
            'You’ve been slacking on your duties lately. You need to start taking things more seriously, or I’ll be forced to remind you of your place, and you really don’t want that.',
          );
        }
        text(' ');
        if (t.ran === 9) {
          text(
            'Hey, girl, you need to start acting like a proper slave and do as you’re told! I’m very close to losing my patience with you. You don’t want me to punish you, do you?',
          );
        }
        text(' ');
      });
      text(' ');
      s.saidfear2 = 1;
      text(' ');
    }
    text(' ');
    if (s.saidfear === 2) {
      text(' ');
      t.ran = random(1, 6);
      text(' You decide to scare ');
      show(s.girlname, '$girlname');
      html(' again, this time by using more subtle words: <br><br>');
      el('em', {}, () => {
        text(' ');
        if (t.ran === 1) {
          text(
            "I hope you understand what I'm saying? I don’t want you dead, I just want your obedience, okay? Improve today, and you don’t have to suffer through all that.",
          );
        }
        text(' ');
        if (t.ran === 2) {
          text(
            "Haha, wipe those tears from your face and just fucking understand what I'm saying, okay? Obedience brings happiness. Disobedience brings screams, red butts and a sore pussy. It's so easy to understand!",
          );
        }
        text(' ');
        if (t.ran === 3) {
          text('Hey, ');
          show(s.girlname, '$girlname');
          text(
            ", all that might not happen if you just do as I say, okay? But I'm serious. Your ass will suffer if you don’t obey me.",
          );
        }
        text(' ');
        if (t.ran === 4) {
          text(
            'But! You don’t have to suffer through all that cruelty as long as you do as I say, okay? This is your one chance to improve yourself. I know you can! Start today!',
          );
        }
        text(' ');
        if (t.ran === 5) {
          text(
            "Haha… Well, all that can be avoided if you just stop with that attitude and improve yourself. I'm not a bad guy. I can show leniency. But I demand obedience and gratitude. Okay?",
          );
        }
        text(' ');
        if (t.ran === 6) {
          text(
            "Alright. I hope you'll soak up all that I've said. You don’t have to suffer through a week-long rape and hundreds of lashes – if you start showing some obedience and compliance. That's all I'm asking for. The world out there is not better, ",
          );
          show(s.girlname, '$girlname');
          text(
            ". It's full of deadly animals, girl-hungry raiders and perverted Spheremasters. Here, at my household, you can thrive!",
          );
        }
        text(' ');
      });
      text(' ');
      s.saidfear2 = 2;
      text(' ');
    }
    text(' ');
    s.saidfear = 1;
    text(' ');
    s.stampoints -= 1;
    text(' ');
    s.fearpoints -= 1;
    text(' ');
  }
  text(' ');
  if (s.action === 2) {
    text('  ');
    if (s.saidfear !== 1) {
      text(' You decide to instill ');
      show(s.girlname, '$girlname');
      text(' with fear by using harsh words that you hope will leave ');
      if (t.sex === 0) {
        text('her');
      } else {
        text('him');
      }
      html(' more compliant than before:  <br><br>');
      el('em', {}, () => {
        text(' ');
        if (t.ran === 1) {
          text(
            "Hey bitch! If you don’t start doing exactly as I say, I'll tie you up and give you a hundred lashes – before fucking your ass and tight ",
          );
          if (s.age <= 19) {
            text('teenage');
          } else {
            text('little');
          }
          text(' pussy senseless. Have I made myself clear? I am your Master! Understood?!');
        }
        text(' ');
        if (t.ran === 2) {
          text(' ');
          if (s.girlid === 1) {
            text(
              "I don’t know what that stupid Mr. Robert taught you, but this place is different, young lady! Here, you'll get your ass fucked raw if you don’t do exactly as I say. Have I made myself clear, bitch? Or should we head down to the dungeon? I have the whole, fucking day!",
            );
          } else {
            text(
              "I'm this close to strap you up at the rack and whip your little ass red. Have I made myself clear? You better start doing a better job around here, or I'll spend the night pounding that body until you fall unconscious. Understood, ",
            );
            if (s.age <= 19) {
              text('young lady');
            } else {
              text('bitch');
            }
            text('?');
          }
          text(' ');
        }
        text(' ');
        if (t.ran === 3) {
          text(
            "I'm gonna summon a crew of mercenaries who'll rape you senseless if you don’t start doing exactly as I say. Understood? You need to improve yourself around here",
          );
          if (s.age <= 19) {
            text(', young lady');
          }
          text('! Immediately.');
        }
        text(' ');
        if (t.ran === 4) {
          if (s.girlid === 1) {
            text(
              "So, I guess you're used to sucking that limp cock of Mr. Robert each morning, and then grazing his wealth like a careless kitten. But here, we do stuff differently. I'll drag you down to the dungeon, hook your ass and fuck that cute mouth of yours for hours if you don’t start doing exactly as I say. Understood? I want to see some FUCKING IMPROVEMENT!",
            );
          } else {
            text('If I don’t seem some improvement, TODAY, I promise you, ');
            show(s.girlname, '$girlname');
            text(
              ", that you and I will spend a fucking week down in my dungeon, where you'll eat nothing but my cum, and hear nothing else than the constant swing of my belt. UNDERSTOOD? ",
            );
          }
          text(' ');
        }
        text(' ');
        if (t.ran === 5 || t.ran === 6) {
          text('Oh, sweet, sweet ');
          show(s.girlname, '$girlname');
          text(
            '. Walking around here like a fucking diva. You know what I do to divas like you? I fuck them senseless, whip their asses and then sell them as sex-toys to a company of mercenaries down at the Watery Eyes slave market. You want that? No? Well, start acting like a fucking slave then!',
          );
        }
        text(' ');
        if (t.ran === 7) {
          text(
            'Listen to me very carefully. My patience with you is at an end. A disobedient slave is worthless to me. You will start acting like a proper slave, or I will be forced to find other ways to recoup my investment. You don’t want to end up serving as a cumdump for a group of raiders, do you? Are your duties here truly so horrible that you’d rather spend the rest of your life being gang-raped by a bunch of dirty sadists?',
          );
        }
        text(' ');
        if (t.ran === 8) {
          text(
            'I’ve had enough of your lax attitude. I will not tolerate any disobedience or laziness in my slaves, and if you continue to act like a worthless fucktoy I will drag you down into my dungeon and treat you like one. Am I being clear? I will tie you up and use each and everyone of your holes until you’re reduced to little more than a bruised sobbing mess with cum leaking out of your abused body if you don’t clean up your act. Understood?',
          );
        }
        text(' ');
        if (t.ran === 9) {
          text(
            'I’ve had enough of your bullshit, bitch! If you keep disrespecting me and not doing as you’re told, I’ll have you restrained and put on display in the Redhaven market as a fucking public cumdump! We’ll see if you’re still so insubordinate once a hundred men have dumped a load in your pussy, you good-for-nothing whore.',
          );
        }
        text(' ');
      });
      text(' ');
      s.saidfear2 = 3;
      text(' ');
    }
    text(' ');
    if (s.saidfear === 1) {
      text(' ');
      t.ran = random(1, 6);
      text(' You decide to scare ');
      show(s.girlname, '$girlname');
      html(' again, this time by using more harsh words: <br><br>');
      el('em', {}, () => {
        text(' ');
        if (t.ran === 1) {
          text(
            "I'm a nice guy, but I can also be a demon. Especially with girls who disobey me. I'll torture them, rape them and paint their bodies in red lashes until they learn how to say Please, Sorry and Thank you in a proper manner! Do you understand what I'm trying to say? Obey me, or suffer the fucking consequences!",
          );
        }
        text(' ');
        if (t.ran === 2) {
          text(
            'And I don’t think you want me to go into all the details on what happens to a girl who needs a "correction". Long hours tied to the rack, taking my dildos and prodding hands up her tight little holes, when I\'m not fucking her mouth or lashing her butt with my belt. That could be you. Tonight, or tomorrow. For weeks. So. FUCKING IMPROVE, or face the consequences. ',
          );
        }
        text(' ');
        if (t.ran === 3) {
          text(
            "And adding to that, I don’t think you want me to describe all the grueling punishments that awaits a disobedient girl. The cane, the dildos, the long mouth-rapes… Spending several nights tied to a dildo chair or trapped in a cage. Yeah, and that's just the beginning. So, FUCKING IMPROVE, and you'll be the happiest little bitch in Redhaven. It's really easy, ",
          );
          show(s.girlname, '$girlname');
          text('!');
        }
        text(' ');
        if (t.ran === 4) {
          text(
            "So, if I should speak more clearly… Obey, and I'll leave your butt alone. Disobey, and I'll fuck you in the ass so hard that you'll beg me to kill you. UNDERSTOOD?",
          );
        }
        text(' ');
        if (t.ran >= 5) {
          text(
            "Okay, so are we good? Or do we need a repetition? I'm your Master – I can rape, kill and torment you in any way I see fit. Nobody will care about the screams coming from my basement at nights, as I power-fuck your little butthole before bedtime. Nobody will care about the ",
          );
          if (s.age <= 19) {
            text('young');
          }
          text(
            " girl trapped downstairs when they're here on parties. Because she IS A DISOBEDIENT, LITTLE SLUT! And she deserves it. You wanna be that girl? No?",
          );
        }
        text(' ');
      });
      text(' ');
      s.saidfear2 = 4;
      text(' ');
    }
    text(' ');
    s.saidfear = 2;
    text(' ');
    s.stampoints -= 1;
    text(' ');
    s.fearpoints -= 1;
    text(' ');
  }
  text(' ');
  if (s.action >= 1) {
    html('<br><br>');
    if (s.chance >= 1) {
      text(' ');
      include('Success');
      html('<br><br> Your words go deep into ');
      show(s.girlnames, '$girlnames');
      text(' mind, affecting ');
      if (t.sex === 0) {
        text('her');
      } else {
        text('him');
      }
      html(' in just the way you hoped they would. <br><br>');
      el('strong', {}, () => {
        show(s.girlname, '$girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (s.saidfear2 === 1) {
          text(' ');
          if (s.willpower <= 19) {
            text(' ');
            if (t.ran === 1) {
              text('I… I will remember, ');
              show(s.callname, '$callname');
              text(". Sorry if I've been bad or… Offended you in any way. It was not my intention.");
            }
            text(' ');
            if (t.ran === 2) {
              text('I… I will (sobbing) not defy you, ');
              show(s.callname, '$callname');
              text(". I promise. Sorry if I've made you mad.");
            }
            text(' ');
            if (t.ran === 3) {
              text('Eh… Yes, Sir, very clear. I will… I would never do that.');
            }
            text(' ');
            if (t.ran === 4) {
              text('Yes, of course… ');
              show(s.callname, '$callname');
              text('. I will remember those rules. I promise (faint sobbing)!');
            }
            text(' ');
            if (t.ran === 5) {
              text("I've noticed… ");
              show(s.callname, '$callname');
              text(". I'm sorry if I've offended you. Please, don’t tie me up against that oak. I'll do better!");
            }
            text(' ');
            if (t.ran === 6) {
              text("What… What have I done to offend you? Okay, I'll improve! I promise! (faint sobbing).");
            }
            text(' ');
            if (t.ran === 7) {
              text('(Frightened whimper) “O-oh, no, Master! I-I’ll do as I’m told, I swear!');
            }
            text(' ');
            if (t.ran === 8) {
              text('(Sobbing) I-I’m sorry, Master! I’ll work harder for you! Please don’t hurt me!');
            }
            text(' ');
            if (t.ran === 9) {
              text(
                'P-please don’t, Master… I’ll work very very hard for you a-and show you that I’m a good, obedient girl who doesn’t need to be punished!',
              );
            }
            text(' ');
          }
          text(' ');
          if (s.willpower >= 20 && s.willpower <= 39) {
            text(' ');
            if (t.ran === 1) {
              text("Alright… Message received. I'll really try to appreciate my position better, okay?");
            }
            text(' ');
            if (t.ran === 2) {
              text("I am not planning to defy you… It's just… Okay… I've heard your warning. I'll improve.");
            }
            text(' ');
            if (t.ran === 3) {
              text("Yeah, Yeah, I know. I'll never do that, okay. I promise.");
            }
            text(' ');
            if (t.ran === 4) {
              text('Ehm, yes, ');
              show(s.callname, '$callname');
              text(". All clear. I'll try to improve my manners, I promise.");
            }
            text(' ');
            if (t.ran === 5) {
              text("Oh… I wouldn’t wanna end up there… I promise I'll improve, okay?");
            }
            text(' ');
            if (t.ran === 6) {
              text("Ehm. Yeah, perfectly clear. I'll improve, I promise!");
            }
            text(' ');
            if (t.ran === 7) {
              text('I-I’m sorry, Master. There’s no need to hurt me. I’ll do better, okay?');
            }
            text(' ');
            if (t.ran === 8) {
              text('Oh, I’m very sorry, Master. I’ll work hard and improve for you, okay? I understand my place.');
            }
            text(' ');
            if (t.ran === 9) {
              text(
                'Yes, Master! Oh, I mean, no, Master, I don’t want to be punished. I’ll work harder for you, so please keep your hands to yourself, okay?',
              );
            }
            text(' ');
          }
          text(' ');
          if (s.willpower >= 40) {
            text(' ');
            if (t.ran === 1) {
              text("Raider's fuck-toy… Doesn’t sound very fun. Okay, jikes, you've made yourself clear. I'll improve…");
            }
            text(' ');
            if (t.ran === 2) {
              text("That sounds good. The last part at least. I'll give it some thought… I promise.");
            }
            text(' ');
            if (t.ran === 3) {
              text('Message received (shaking voice). ');
              if (s.girlid === 11) {
                text('I know your sort. The space marine agenda. ');
              } else {
                text('Was there anything else?');
              }
              text(' ');
            }
            text(' ');
            if (t.ran === 4) {
              text(
                "You should put that up on a plaque or something (nervous laughter). Ehm, okay, I got it. I'll improve, okay.",
              );
            }
            text(' ');
            if (t.ran === 5) {
              text(
                "Jikes… Okay. I got it. Again. Well, don’t think I wanna end up there. I'll try to be less of a nuisance, I promise.",
              );
            }
            text(' ');
            if (t.ran === 6) {
              text(
                "Haha… You really like kinky stuff, do you? … Ehm, well, alright, message clearly received. I'll do my best, okay?",
              );
            }
            text(' ');
            if (t.ran === 7) {
              text('No, Master. I’ll try to do better, I don’t want to be whipped. I’ll be good.');
            }
            text(' ');
            if (t.ran === 8) {
              text('Look, I’ll put a little more effort in, okay? No need for any rough stuff.');
            }
            text(' ');
            if (t.ran === 9) {
              text(
                'Easy there, let’s not do anything rash, okay? I can see that I maybe need to improve, so I’ll work harder for you, alright?',
              );
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.saidfear2 === 2) {
          text(' ');
          if (s.willpower <= 19) {
            text(' ');
            if (t.ran === 1) {
              text(
                "(Sobbing) Please, please show mercy, I'll improve right away, I promise. I'll be your little, obedient slave girl!",
              );
            }
            text(' ');
            if (t.ran === 2) {
              text("(Sobbing) I… I understand. I promise I'll do better.");
            }
            text(' ');
            if (t.ran === 3) {
              text("Please… I'll obey, I promise. Don’t whip my butt!");
            }
            text(' ');
            if (t.ran === 4) {
              text("I… I will, okay? I'll do better. I promise.");
            }
            text(' ');
            if (t.ran === 5) {
              text("I know you're a good Master. (faint sobbing). I promise I'll improve.");
            }
            text(' ');
            if (t.ran === 6) {
              text(
                "I… I know that I'm at a fantastic place and I'll show that gratitude more. I promise! (faint sobbing)",
              );
            }
            text(' ');
          }
          text(' ');
          if (s.willpower >= 20 && s.willpower <= 39) {
            text(' ');
            if (t.ran === 1) {
              text("Alright, alright. I hear what you're saying. I'll improve. I promise!");
            }
            text(' ');
            if (t.ran === 2) {
              text("I… I understand, okay? I'll improve (sobbing)!");
            }
            text(' ');
            if (t.ran === 3) {
              text(
                "I understand completely (faints sobbing). I don’t want a hurting ass. Please. Show mercy. I'll do everything to please you, okay? Almost anything.",
              );
            }
            text(' ');
            if (t.ran === 4) {
              text("Okay, okay, I'll start… I'll start today, if you just give me a chance.");
            }
            text(' ');
            if (t.ran === 5) {
              text("I totally understand that. I am your slave, after all. I'll improve.");
            }
            text(' ');
            if (t.ran === 6) {
              text('Okay. When you put it that way, I guess… I understand what you mean. Sorry for offending you…');
            }
            text(' ');
          }
          text(' ');
          if (s.willpower >= 40) {
            text(' ');
            if (t.ran === 1) {
              text("I'm no good dead. That's for sure. Okay, message received. ");
            }
            text(' ');
            if (t.ran === 2) {
              text(
                "I'm not crying! I'm just mad. Anyway, yeah, I get you. Just… Let me prove myself, okay? I'll work with my… \"un-slavery issues\".",
              );
            }
            text(' ');
            if (t.ran === 3) {
              text(
                "(Angry voice) It will?? Well, you'll suf… Okay… Okay… I get it. You win. I'll… try to work on what I'm doing wrong, okay? But please, just leave me alone for now.",
              );
            }
            text(' ');
            if (t.ran === 4) {
              text(
                'Haha… You sound like a fucking… Eh, never mind. Okay, message received (shaking voice). I\'ll improve. I "promise"!',
              );
            }
            text(' ');
            if (t.ran === 5) {
              text(
                "Not a bad guy? Okay. I might have a different opinion. But I get it. Bad guys are not to be messed with. I'll improve. I promise.",
              );
            }
            text(' ');
            if (t.ran === 6) {
              text(
                'Haha… That just sounds… Eh, never mind. I\'ll improve. I\'ll try to "thrive" here. As long as you don’t pull any more shit, okay?',
              );
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.saidfear2 === 3) {
          text(' ');
          if (s.willpower <= 19) {
            text(' ');
            if (t.ran === 1) {
              text("(Sobbing) Yes! I understand! You're my Master! I'll not to anything to upset you, I promise.");
            }
            text(' ');
            if (t.ran === 2) {
              text(' ');
              if (s.girlid === 1) {
                text(
                  "No.. Sorry… (Sobbing) Mr. Robert was more like a father to me… I… I promise I'll improve now when I'm at a real Master's household. Please, just don’t hurt me!",
                );
              } else {
                text("I… I understand. Please, don’t rape me! I'll be a good girl. I promise!");
              }
              text(' ');
            }
            text(' ');
            if (t.ran === 3) {
              text("No… No please, I don’t want to be gang-raped! I'll improve. I promise!");
            }
            text(' ');
            if (t.ran === 4) {
              if (s.girlid === 1) {
                text("Please, don’t speak like that about him! I'll improve, I promise! I'll do whatever you say!");
              } else {
                text(
                  "(Sobbing) I understand! I understand completely! Sorry if I've done something wrong! Please, show mercy, ",
                );
                show(s.callname, '$callname');
                text('.');
              }
              text(' ');
            }
            text(' ');
            if (t.ran === 5 || t.ran === 6) {
              text(
                "No… (Sobbing) I'm no diva. Sorry if I've offended you. It's just a mistake. I love serving you and I'll show it!",
              );
            }
            text(' ');
            if (t.ran === 7) {
              text(
                'Oh no, no no nonono please don’t do that, Master! I-I’ll be a good girl, I swear! Please don’t sell me, I l-love it here! R-really, you’re so kind, a-and fair, and I should be grateful for the opportunity to serve you! I’ll work harder on my duties, I won’t let you down again! Just please don’t give me to raiders!',
              );
            }
            text(' ');
            if (t.ran === 8) {
              text(
                'P-please, don’t! I-I mean, U-Um, I am y-yours to use and abuse, Master, I will accept whatever punishment you… (breaking down into tears) whatever punishment you feel I deserve. Please… be merciful…',
              );
            }
            text(' ');
            if (t.ran === 9) {
              text(
                'Nonono please don’t do that! I’m sorry, I’m so sorry! Please don’t let that happen to me! I’ll be a good slave! I’ll serve you however you want! Use me however you want, just please don’t do that to me!',
              );
            }
            text(' ');
            if (s.defcount <= 3) {
              text(
                "But… I don’t honestly think I've been that defiant toward you… Please! There must be some kind of mistake!",
              );
            }
            text(' ');
          }
          text(' ');
          if (s.willpower >= 20 && s.willpower <= 39) {
            text(' ');
            if (t.ran === 1) {
              text("Alright. Message received. I'll…. (faint sobbing) I'll improve. I promise!");
            }
            text(' ');
            if (t.ran === 2) {
              if (s.girlid === 1) {
                text(
                  "I… I understand. He was… a different kind of Master. But I understand that you have other rules. I'll be more… compliant. Sorry if I've offended you (sobbing)!",
                );
              } else {
                text(
                  "No, please don’t do that. I promise I'll improve. I… I understand I have some stuff to work on. … (faint sobbing).",
                );
              }
              text(' ');
            }
            text(' ');
            if (t.ran === 3) {
              text("Okay, I get it. No, I don’t wanna be gang-raped. I'll improve. Immediately. ");
            }
            text(' ');
            if (t.ran === 4) {
              if (s.girlid === 1) {
                text("Wh… What… No, please… I'll do better. But you don’t have to speak like that (blush)… Okay…");
                s.humiliation += 4;
              } else {
                text(
                  "I… I understand. And I'm sorry if I've done something wrong. I can't figure out what it is exactly, but I'll be a better slave, I promise.",
                );
              }
              text(' ');
            }
            text(' ');
            if (t.ran === 5 || t.ran === 6) {
              text(
                "I would call myself a… Okay… I get it. I've upset you. Sorry for that. I'll do better (shaking voice). I swear.",
              );
            }
            text(' ');
            if (t.ran === 7) {
              text(
                'L-look, please don’t do that. I’ll clean up my act, okay? I’ll prove my worth. Please, please don’t sell me to raiders. I-I don’t even want to think about what that’d be like… I’ll be a good slave for you, so please don’t okay?',
              );
            }
            text(' ');
            if (t.ran === 8) {
              text(
                'Y-yes, Master! I understand. I’ll improve, I will! So please, don’t hurt me, okay? I-I don’t… want to be used like that…',
              );
            }
            text(' ');
            if (t.ran === 9) {
              text(
                'P-please don’t do that, Master! I… I understand my place, I’ll work harder for you, okay? I’ll try to show you the respect you deserve. Just… please don’t ever make me think about such a horrible thing again…',
              );
            }
            text(' ');
          }
          text(' ');
          if (s.willpower >= 40) {
            text(' ');
            if (t.ran === 1) {
              text('Wow… Easy… Okay, I get it. Jikes… I\'ll… "improve", or whatever it is you want me to do.');
            }
            text(' ');
            if (t.ran === 2) {
              if (s.girlid === 1) {
                text(
                  "Well, he wouldn’t be speaking like you, that's for sure. But I get it… I am just a small girl, and you're a grown man. I'll follow your rules better. I promise…",
                );
              } else {
                text(
                  "Shit. An Alpha male… I better crawl back to my slave bed and weep. Yeah, I'll do better. I promise… (sigh)",
                );
              }
              text(' ');
            }
            text(' ');
            if (t.ran === 3) {
              text(
                "Threatening me with a gang-rape. That's low. But I understand. I understand completely. It's a tough world and I should be thankful. I'll show a better attitude. I promise. ",
              );
            }
            text(' ');
            if (t.ran === 4) {
              if (s.girlid === 1) {
                text(
                  "He was an honorable man, most of the times. So please, don’t speak of a nobleman in that manner. I beg you. Anyway, message received. I'll improve. I promise.",
                );
              } else {
                text(
                  "I wouldn’t want that. So… Okay, I'll improve. I'll do my best to satisfy you with my labor. And all that…",
                );
              }
              text(' ');
            }
            text(' ');
            if (t.ran === 5 || t.ran === 6) {
              text(
                "Yeah, yeah, okay. I get it. Gang-raped, sex-toy and all that… I'll do better. At least I have a roof over my head.",
              );
            }
            text(' ');
            if (t.ran === 7) {
              text(
                'Pfft, you wouldn’t do that, w-would you?” (She looks defiant, but you can see fear in her eyes) “No, you don’t have the guts to sell me to a pack of… a pack of raiders. But I’ll… try to work harder for you, okay?',
              );
            }
            text(' ');
            if (t.ran === 8) {
              text('Hey, d-don’t talk to me like that, please. I’ll work harder for you, okay? Can I please… go now? ');
            }
            text(' ');
            if (t.ran === 9) {
              text(
                'Y-you… you’re not bluffing, are you? You really are a sick-” (She cuts herself off before she insults you) I mean, I’ll try and have a better attitude moving forward, ',
              );
              show(s.callname, '$callname');
              text('.');
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.saidfear2 === 4) {
          text(' ');
          if (s.willpower <= 19) {
            text(' ');
            if (t.ran === 1) {
              text('I… I will do better. (Sobbing) I promise. Please, don’t hurt me. ');
              if (s.girlid === 1) {
                text('I come from a great household and I will use all those skills better!');
              }
              text(' ');
            }
            text(' ');
            if (t.ran === 2) {
              text('(Sobbing) Please, ');
              show(s.callname, '$callname');
              text(". Don’t hurt me. I'll do better. I don’t want you to rape me… I… I… (Continued sobbing)…");
            }
            text(' ');
            if (t.ran === 3) {
              text("(Sobbing) I… I promise I'll improve. I wanna be happy… Sorry if I've offended you. ");
              if (s.girlid === 1) {
                text(
                  "My old Master, Mr. Robert, was very kind. Perhaps… Too kind… I'll wash away that behavior. Immediately.",
                );
              }
              text(' ');
            }
            text(' ');
            if (t.ran === 4) {
              text("(Faints sobbing) No please… Don’t kill me. I'll do better. I promise!");
            }
            text(' ');
            if (t.ran >= 5) {
              text(
                "No! No, I don’t wanna be that girl! (Sobbing). I'll… I'll be good. I promise. Please. I didn’t know…",
              );
            }
            text(' ');
            if (s.defcount <= 4) {
              text("But… I… I don’t honestly think I've been that defiant toward you.");
            }
            text(' ');
          }
          text(' ');
          if (s.willpower >= 20 && s.willpower <= 39) {
            text(' ');
            if (t.ran === 1) {
              text("Alright, alright! Moonfuck… I understand. Please, don’t rape me! I'll be a better maid. Okay?");
            }
            text(' ');
            if (t.ran === 2) {
              text("Why… Why are… Never mind. I'll do better. I swear. Okay? ");
              if (s.girlid === 1) {
                text(
                  'I understand this place is different from my last household. Mr. Robert didn’t consider us his servants. That was… foolish of him… (faint sobbing)…',
                );
              }
              text(' ');
            }
            text(' ');
            if (t.ran === 3) {
              text(
                "I… I don’t know what to say… (faint shiver)… I guess I should take your warning seriously… Ehm… I'm sorry if I've done something wrong. I promise I'll improve, okay?",
              );
            }
            text(' ');
            if (t.ran === 4) {
              text(
                "(Gasp) Wh… What are you saying? I'm so sorry if I've behaved badly… I… I didn’t mean to… Okay? Please. I'll do better. ",
              );
              if (s.girlid === 1) {
                text("I guess the leniency at Mr. Robert's took its toll on my… efficiency. Sorry, ");
                show(s.callname, '$callname');
                text('…');
              }
              text(' ');
            }
            text(' ');
            if (t.ran >= 5) {
              text("I… I… Certainly not. I'll heed your warning and improve… (faint sobbing)… Okay?");
            }
            text(' ');
          }
          text(' ');
          if (s.willpower >= 40) {
            text(' ');
            if (t.ran === 1) {
              text("Alright, I get it. Big bad demon. I'll watch out, okay? I'll do better!");
            }
            text(' ');
            if (t.ran === 2) {
              text(
                "Oh, you'd like to do all that to me, wouldn't you? But okay. I get the message. I'll… calm down, so we can avoid all that rape part. I promise. ",
              );
            }
            text(' ');
            if (t.ran === 3) {
              text('Shit… Yeah. That sounds pretty easy. Message received (stunned voice). ');
            }
            text(' ');
            if (t.ran === 4) {
              text(
                "Okay, we've reached that part in our relationship now. Alright. I get it. I'll act more like your slave from now on! Are you satisfied?",
              );
            }
            text(' ');
            if (t.ran >= 5) {
              text(
                "Fine. Okay… No, I don’t wanna be that girl (sigh). I'll try to be your good little slave from now on, I promise.",
              );
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
      });
      if (s.defcount <= 2) {
        t.aff = 4;
        s.scarefactor += 1;
      }
      if (s.defcount >= 3) {
        t.aff = 2;
        s.scarefactor += 1;
      }
      if (s.defcount >= 20) {
        t.aff = 1;
      }
      if (s.willpower >= 40) {
        t.aff += 1;
      }
      if (s.traitjaded >= 50) {
        t.aff -= 1;
      }
      if (s.masterlove >= 60 && setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 19) {
        t.aff += 1;
      }
      if (s.masterlove >= 80 && setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 19) {
        t.aff += 1;
      }
      if (s.saidfear2 >= 3) {
        t.aff += 1;
      }
      t.fear = 5;
      if (s.masterlove >= 60) {
        t.fear -= 1;
      }
      if (s.traitjaded >= 50) {
        t.fear -= 1;
      }
      if (s.masterlove >= 80) {
        t.fear -= 1;
      }
      if (s.saidfear2 >= 3) {
        t.fear += 1;
      }
      if (s.masterbeauty <= 29) {
        t.fear += 1;
      }
      if (s.masterbeauty <= 19) {
        t.fear += 2;
      }
      html('<br><br> You have successfully increased ');
      show(s.girlnames, '$girlnames');
      text(' ');
      el('strong', {}, () => {
        text('Fear (+');
        show(t.fear, '_fear');
        text(')');
      });
      text('. ');
      if (t.aff !== 0) {
        if (t.sex === 0) {
          text('Her');
        } else {
          text('Him');
        }
        text(' ');
        el('strong', {}, () => {
          text('Affection (-');
          show(t.aff, '_aff');
          text(')');
        });
        text(' toward you has also decreased!');
      }
      text(' ');
      if (t.ran >= 7 && s.willpower >= 20) {
        html('<br><br>');
        if (t.sex === 0) {
          text('Her');
        } else {
          text('His');
        }
        html(' <strong>WILLPOWER (-1)</strong> has decreased! ');
        s.willpower -= 1;
        text(' ');
      }
      text(' ');
      if (t.ran <= 2 && s.traitsub <= 99 && s.willpower <= 29) {
        html('<br><br>');
        if (t.sex === 0) {
          text('Her');
        } else {
          text('His');
        }
        html(' <strong>Submissive Trait value (+1)</strong> has also increased! ');
        s.traitsub += 1;
        text(' ');
      }
      text(' ');
      s.humiliation += 1;
      text(' ');
      s.afraid += t.fear;
      text(' ');
      s.masterlove -= t.aff;
      text(' ');
      s.defcount -= 2;
      text(' ');
      s.happiness -= 1;
      text(' ');
      if (s.willpower >= 35) {
        s.scarefactor += 1;
      }
      text(' ');
    }
    text(' ');
    if (s.chance <= 0) {
      text(' ');
      include('Fail');
      html('<br><br> Your words are unsuccessful in affecting ');
      show(s.girlname, '$girlname');
      html(' – at least in the way you hoped they would. <br><br>');
      if (s.saidfear2 === 1) {
        text(' ');
        if (s.willpower <= 19) {
          text(' However, ');
          if (t.sex === 0) {
            text('her');
          } else {
            text('his');
          }
          html(' low WILLPOWER gives you an answer with at least some form of respect: <br><br>');
          el('em', {}, () => {
            text(' ');
            if (t.ran === 1) {
              text('Okay… I guess… I should think about that more often, ');
              show(s.callname, '$callname');
              text('…');
            }
            text(' ');
            if (t.ran === 2) {
              text("B… Good words… I'll take that into consideration (fake smile).");
            }
            text(' ');
            if (t.ran === 3) {
              text("I've never thought about stealing from you, ");
              show(s.callname, '$callname');
              text('. No way. Was that all? I need to… I have some chores to do.');
            }
            text(' ');
            if (t.ran === 4) {
              text('(Yawn) Yes… Yes… Perfectly clear. Rules. I remember them better now, ');
              show(s.callname, '$callname');
              text(' (fake smile).');
            }
            text(' ');
            if (t.ran === 5) {
              if (s.avatars >= 2) {
                text('Really? ');
                show(s.avIn_girlname, '$avIn_girlname');
                text(" told me that worn bark was caused by denaar fungus? I didn’t know. Okay, I'll remember that!");
              } else {
                text("Ouch. That sounds… painful. Okay, I'll remember that, ");
                show(s.callname, '$callname');
                text('.');
              }
            }
            text(' ');
            if (t.ran === 6) {
              text('Ouch. Yes… Perfectly clear (fake smile). Can I go now… ');
              show(s.callname, '$callname');
              text('?');
            }
            text(' ');
            if (t.ran === 7) {
              text(
                'I-I… um… I don’t think you need to be so mean, I’ve been a good girl for you. I’m sorry, I’ll… try to be better for you, Master.',
              );
            }
            text(' ');
            if (t.ran === 8) {
              text(
                'Look… I’ll try to do better, but… I really think I’ve been working hard… I’ll try to do better for you though. ',
              );
            }
            text(' ');
            if (t.ran === 9) {
              text(
                'A-am I really doing that badly? I… I’m sorry, Master, I’ll try to do better, but I really think I’m a good slave…',
              );
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
        if (s.willpower >= 20 && s.willpower <= 39) {
          text(' ');
          t.def = 1;
          text(' ');
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          el('em', {}, () => {
            text(' ');
            if (t.ran === 1) {
              text(
                "Haha… Well… Considering that bad mouth of yours, this place is not far from a Spheremaster's dungeon! Are you done?",
              );
            }
            text(' ');
            if (t.ran === 2) {
              text(
                'You sound… Sick… Perverted… Do you think talking like that is gonna make me wanna stay here? You really need to work on your tactics! Okay, I got other stuff to do. Are we done here?',
              );
            }
            text(' ');
            if (t.ran === 3) {
              text("Oh, you've made yourself perfectly clear. (Whisper) Asshole… Are we done here?");
            }
            text(' ');
            if (t.ran === 4) {
              text('Haha… Okay. Rules. Who doesn’t need that? ');
              if (s.girlid === 1) {
                text("By the way! (shivering voice) They are almost the opposite of Mr. Robert's rules!");
              }
            }
            text(' ');
            if (t.ran === 5) {
              text(
                "Haha, that just sounds like a story you've made up. I think my obedience is perfectly fine, though. Are we done here?",
              );
            }
            text(' ');
            if (t.ran === 6) {
              text('Wow… Okay, okay… I get it. Bad, cruel man beating his poor slave. Very scary. Are you done?');
            }
            text(' ');
            if (t.ran === 7) {
              text('I’ve been working plenty hard for you, there’s no call for you to treat me this way.');
            }
            text(' ');
            if (t.ran === 8) {
              text(
                'Don’t try and frighten me, sir, I don’t believe that I have been slacking off and I won’t let you punish me for something I’m not doing.',
              );
            }
            text(' ');
            if (t.ran === 9) {
              text(
                'Hey, I’ve worked plenty hard for you, you don’t have any reason to talk that way to me, and definitely no reason to punish me!',
              );
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
        if (s.willpower >= 40) {
          text(' ');
          t.def = 2;
          text(' ');
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          el('em', {}, () => {
            text(' ');
            if (t.ran === 1) {
              text(
                "Haha. Pathetic. It almost sounds like you'd enjoy getting buttfucked by Spheremaster's! Is that a fetish of yours? Come on Mr. ",
              );
              show(s.pcLastName, '$pcLastName');
              text(". Go fetch a dildo and I'll use it on you!");
            }
            text(' ');
            if (t.ran === 2) {
              if (s.girlid === 2) {
                text(
                  "Haha, are you threatening a raider with raiders? Come on, loser. Yeah, go ahead, sell me, and I'll make the raiders turn on you and make you their fuck-toy instead. Sounds good? ",
                );
                t.def += 2;
                text(' ');
              } else {
                text("I think I've shown you enough respect already. Don’t threaten me again, got it? ");
                if (s.masterlove <= 39) {
                  text('Asshole.');
                }
              }
            }
            text(' ');
            if (t.ran === 3) {
              text('Haha… Pathetic. You just stuttered there… Feeling a bit insecure around girls? ');
              if (s.girlid === 9 && s.masterlove <= 69) {
                text('And hombre, I take as much fucking gold I want from this place, okay?');
              }
            }
            text(' ');
            if (t.ran === 4) {
              text(
                'Haha. Fuck! Nooo! And those were my guidelines in life (confident smile). I think we have a conflict of interest here… Loser… Are we done?',
              );
            }
            text(' ');
            if (t.ran === 5) {
              text('What? Hey, Mr. "');
              show(s.pcLastName, '$pcLastName');
              text('", if you ever threaten me with that cane again, I\'ll turn and use it on you instead. Okay?');
            }
            text(' ');
            if (t.ran === 6) {
              text(
                'You almost sound like a poet. Hey, why don’t you go outside and write something else, while blowing yourself? ',
              );
              t.def += 2;
              text(' ');
            }
            text(' ');
            if (t.ran === 7) {
              text('Fuck off with that, you don’t scare me. You wanna whip me? Try it, asshole.');
            }
            text(' ');
            if (t.ran === 8) {
              text('You want to show me my place? Come on and fucking try it then, you can’t intimidate me.');
            }
            text(' ');
            if (t.ran === 9) {
              text(
                'Hah! You think I’m scared of some vague threat of “punishment?” Please, you’re pathetic. Don’t even try it.',
              );
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.saidfear2 === 2) {
        text(' ');
        if (s.willpower <= 19) {
          text(' However, ');
          if (t.sex === 0) {
            text('her');
          } else {
            text('his');
          }
          html(' low WILLPOWER gives you an answer that contains at least some form of respect: <br><br>');
          el('em', {}, () => {
            text(' ');
            if (t.ran === 1) {
              text('Alright… I… Think I get it… Are we done, ');
              show(s.callname, '$callname');
              text('? (faint sobbing)');
            }
            text(' ');
            if (t.ran === 2) {
              text("No… I… I mean, yes, it's really easy to understand. Thanks for the lecture. Can I go now, ");
              show(s.callname, '$callname');
              text('?');
            }
            text(' ');
            if (t.ran === 3) {
              text('Okay. I understand. …');
            }
            text(' ');
            if (t.ran === 4) {
              text('Okay, okay. I will, ');
              show(s.callname, '$callname');
              text(' (fake smile).');
            }
            text(' ');
            if (t.ran === 5) {
              text("I get it. I understand (yawn). Sorry. I'm a bit off today. That's probably why you are mad.");
            }
            text(' ');
            if (t.ran === 6) {
              text('Yes, and I intend to. I intend to thrive here, ');
              show(s.callname, '$callname');
              text(' (fake smile). ');
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
        if (s.willpower >= 20 && s.willpower <= 39) {
          text(' ');
          t.def = 1;
          text(' ');
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (t.ran === 1) {
              text(
                "With all that stuff you just said, how do you even think I'll be able to respect you? (faint sobbing)",
              );
            }
            text(' ');
            if (t.ran === 2) {
              text('Yeah. Just carry on with your shouts and evil words… (faint sobbing)');
            }
            text(' ');
            if (t.ran === 3) {
              text("Message received. I'll leave now. I got stuff to do, okay?");
            }
            text(' ');
            if (t.ran === 4) {
              text("You're so… Shocking… I don’t know what to say… Is that all for today?");
            }
            text(' ');
            if (t.ran === 5) {
              text('Not a bad guy? Didn’t you hear what you just said to me? Bah…');
            }
            text(' ');
            if (t.ran === 6) {
              text(
                "You don’t have to continue threatening me. I've received your message. It hasn’t improved anything, though.",
              );
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
        if (s.willpower >= 40) {
          text(' ');
          t.def = 2;
          text(' Your ');
          show(t.callit, '_callit');
          text(" can't hold back ");
          if (t.sex === 0) {
            text('her');
          } else {
            text('his');
          }
          text(' laughter as ');
          if (t.sex === 0) {
            text('she');
          } else {
            text('he');
          }
          html(' responds defiantly: <br><br>');
          el('em', {}, () => {
            text(' ');
            if (t.ran === 1) {
              text("Haha… You're sick. What are you trying to pull with me??");
            }
            text(' ');
            if (t.ran === 2) {
              text(
                "Haha. I'm not crying because I'm afraid. I'm crying because this is so fucking funny. Are we done?",
              );
            }
            text(' ');
            if (t.ran === 3) {
              text(
                "You are really into asses, are you? Haha. Maybe I could fuck you with a dildo one day, so you know how it feels? Or maybe you've already used to that? Haha!",
              );
            }
            text(' ');
            if (t.ran === 4) {
              text("Yay! (thumbs up) Hurray! Yeah, let's start today. ");
              show(s.girlnames, '$girlnames');
              text(
                ' obedience school (sarcastic smile). All aboard. … Are we done? I\'ll go to the kitchen and practice my "don’t-steal-any-snacks" skills right away, Sir.',
              );
            }
            text(' ');
            if (t.ran === 5) {
              text(
                "And I demand some fucking respect, okay? We are human beings, from a once highly-developed society. You're acting like a Beryll Monkey.",
              );
            }
            text(' ');
            if (t.ran === 6) {
              text('Haha. A week? You wouldn’t last ten seconds with me. Come on. Try it!');
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.saidfear2 === 3) {
        text(' ');
        if (s.willpower <= 19) {
          text(' ');
          if (t.sex === 0) {
            text('Her');
          } else {
            text('His');
          }
          html(' low WILLPOWER gives you an answer that contains at least some form of respect, however: <br><br>');
          el('em', {}, () => {
            text(' ');
            if (t.ran === 1) {
              text('Okay, okay… Understood. (faint sobbing). Are we done? I got… stuff to do. ');
              if (s.avatars >= 2 && s.avIn_bondage >= 1) {
                text('I need to go down to ');
                show(s.avIn_girlname, '$avIn_girlname');
                text(' and give her some water.');
              }
              text(' ');
            }
            text(' ');
            if (t.ran === 2) {
              text('Alright… I get it… I… understand… (fake smile).');
            }
            text(' ');
            if (t.ran === 3) {
              text("Okay. I'll really try that, ");
              show(s.callname, '$callname');
              text('. So… Can I leave? Are we done?');
              if (s.avatars >= 2 && s.avIn_bondage >= 1) {
                text('I need to go down to ');
                show(s.avIn_girlname, '$avIn_girlname');
                text(' and give her some water.');
              }
              text(' ');
            }
            text(' ');
            if (t.ran === 4) {
              text('I… I understand. Okay. I get it. I understand everything. ');
            }
            text(' ');
            if (t.ran === 5 || t.ran === 6) {
              text("I'm sorry. I've not been a diva. Not intentionally. Okay… Can I leave? I have chores to do. ");
              if (s.avatars >= 2 && s.avIn_bondage >= 1) {
                text('I need to go down and clean up ');
                show(s.avIn_girlname, '$avIn_girlname');
                text(' for her next bondage session…');
              }
              text(' ');
            }
            text(' ');
            if (t.ran === 7) {
              text(
                'N-No! Please! I’ve really been working hard for you, Master! I-I’m very sorry if you think my work isn’t satisfactory, b-but I’ve been trying my best! Please don’t sell me, I haven’t done anything wrong!',
              );
            }
            text(' ');
            if (t.ran === 8) {
              text(
                'H-hey, p-please don’t hurt me… I don’t think I deserve to hear such v-vicious things… I have served you loyally, wh-why are you threatening me?',
              );
            }
            text(' ');
            if (t.ran === 9) {
              text(
                'Please stop saying these horrific things! I-I know my place, I do! I haven’t done anything wrong, so please don’t make me listen to this, don’t make me think about such things!',
              );
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
        if (s.willpower >= 20 && s.willpower <= 39) {
          text(' ');
          t.def = 1;
          text(' ');
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (t.ran === 1) {
              text('Stop trying to scare me like that! I don’t like that tone. Okay?');
            }
            text(' ');
            if (t.ran === 2) {
              text(
                'I… I understand that I\'m a so called "slave" around here, but I shouldn’t have to take that attitude. I\'ve done nothing wrong!',
              );
            }
            text(' ');
            if (t.ran === 3) {
              text('I… I understand… (fake smile). Was it something else you wanted to say? (Whisper) Fucking twat…');
            }
            text(' ');
            if (t.ran === 4) {
              text(' ');
              if (s.girlid === 1) {
                text(
                  'Stop speaking like that about him! He was a good Master… You should learn from him! Speaking foul words like that will not lead anywhere.',
                );
              } else {
                text(
                  "You… You're really a perfect sadistic Master. Proud? Okay. I get it. Message received. Anything else? (cocky stare)",
                );
              }
              text(' ');
            }
            text(' ');
            if (t.ran === 5 || t.ran === 6) {
              text(
                "I'm not a diva. I'm a person! But every girl trying to be herself is probably wrong in your eyes. Okay. Message received. Was that all?",
              );
            }
            text(' ');
            if (t.ran === 7) {
              text(
                'Hey, I’ve worked hard for you! Please don’t threaten me with such things, I don’t think I’ve done anything to deserve this treatment. Now please let me go, I don’t want to speak to you right now. ',
              );
            }
            text(' ');
            if (t.ran === 8) {
              text(
                'I don’t know why you’re threatening me, I think I’ve performed adequately for you. Please leave me alone, I don’t need punished for something I haven’t done.',
              );
            }
            text(' ');
            if (t.ran === 9) {
              text(
                'H-hey! I’ve done nothing to deserve this, you can’t just push me around like that! Don’t make such horrible threats when I haven’t done anything!',
              );
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
        if (s.willpower >= 40) {
          text(' ');
          t.def = 2;
          text(' ');
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (t.ran === 1) {
              text('What the hell? Don’t you ever use those words again, okay? Understood, punk?');
            }
            text(' ');
            if (t.ran === 2) {
              text(
                'Fuck, you really do have a twisted mind. I hope a lizard eats you alive next time you leave Ikaanos! Asshole…',
              );
            }
            text(' ');
            if (t.ran === 3) {
              text(
                "Haha! You're threatening me with a gang-rape just because I don’t do exactly as I say? Too weak to punish me alone? Fucking loser.",
              );
            }
            text(' ');
            if (t.ran === 4) {
              if (s.girlid === 1) {
                text(
                  "Haha… Mr. Robert never got his cock sucked with that attitude you're displaying. He was such a great man compared to you! Get lost! Please!",
                );
              } else {
                text('Try me, asshole. Come on! Haha… Fucking loser.');
              }
              text(' ');
            }
            text(' ');
            if (t.ran === 5 || t.ran === 6) {
              text(
                "Haha, what? You know, I think you're the diva, throwing around words like that, thinking that you're in command. ",
              );
              if (s.masterlove <= 59) {
                text('Fucking asshole.');
              }
            }
            text(' ');
            if (t.ran === 7) {
              text(
                'Don’t touch me, asshole. We both know you don’t have the balls to try and sell me to a bunch of raiders, they’d just find you as pathetic as I do. Get out of my face.',
              );
            }
            text(' ');
            if (t.ran === 8) {
              text(
                'Fuck off, as if I’d let you touch me. What, I won’t sleep with you like a good little slave so you threaten to rape me? Not gonna happen, "Master".',
              );
            }
            text(' ');
            if (t.ran === 9) {
              text(
                'Asshole! You think that just because you’re a big strong man you can throw me around like that? Fuck off, You’re not gonna do shit and I’m not gonna let you lay your hands on me again! Are we done here?',
              );
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.saidfear2 === 4) {
        text(' ');
        if (s.willpower <= 19) {
          text(' ');
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (t.ran === 1) {
              text('I… I heard you the first time, ');
              show(s.callname, '$callname');
              text(". Please… Stop… Speaking like that. I think I'm a good girl.");
            }
            text(' ');
            if (t.ran === 2) {
              text(
                "I… I understand what you're saying, Sir. I'll try to be a better slave. You've terrorized me enough now, I understand!",
              );
            }
            text(' ');
            if (t.ran === 3) {
              text(
                "Yes, I… I heard you the first time. But please, don’t hurt me. I think I'm a good girl. I've done nothing wrong!",
              );
            }
            text(' ');
            if (t.ran === 4) {
              if (s.girlid === 1) {
                text(
                  "You're so far away from Mr. Robert. I guess kindness is… a rare quality among slave owners. I'll really try to improve, okay? (faint sobbing)",
                );
              } else {
                text('Okay, okay. I heard you the first time, ');
                show(s.callname, '$callname');
                text(". No need to waste your energy on me. I'll do my best, I promise.");
              }
              text(' ');
            }
            text(' ');
            if (t.ran >= 5) {
              text("Certainly not. Lesson learned. You can stop terrorizing me, good Sir. I'll… try to improve. Okay?");
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
        if (s.willpower >= 20 && s.willpower <= 39) {
          text(' ');
          t.def = 1;
          text(' ');
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (t.ran === 1) {
              text('Understood. Or something. Are you done? This has been like an entire lecture…');
            }
            text(' ');
            if (t.ran === 2) {
              text('I… I don’t agree with you… ');
              show(s.callname, '$callname');
              text(". I've been a really good slave and I don’t deserve all this! Are we done?");
            }
            text(' ');
            if (t.ran === 3) {
              text("I wanna be happy, but… I won't get there if you act like this. So, you need to improve too, ");
              show(s.callname, '$callname');
              text('. You really do. This behavior is not okay in an advanced society!');
            }
            text(' ');
            if (t.ran === 4) {
              text("Yeah, yeah… Whatever. I'll try to improve… (Whisper) Asshole…");
            }
            text(' ');
            if (t.ran >= 5) {
              text(
                "Don’t use that strong-man stuff on me, please. I don’t think I deserve it! I've been a very good slave so far! Are we done?",
              );
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
        if (s.willpower >= 40) {
          text(' ');
          t.def = 2;
          text(' ');
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (t.ran === 1) {
              text(' ');
              if (s.girlid === 11) {
                text(
                  'You sound just like the Space Marines up at the Mastersphere… Fucking asshole. Don’t you ever try that with me again, okay?',
                );
              } else {
                text("Haha… You're not a demon. You're a fucking wrool-toad. Pathetic…");
              }
              text(' ');
            }
            text(' ');
            if (t.ran === 2) {
              text("Yeah, go on. Try me, asshole. Don’t try to mindfuck me, I won't budge! Asshole.");
            }
            text(' ');
            if (t.ran === 3) {
              text("Oh, you're really a scary man, a real slave master. Haha… Fucking loser. Are we done?");
            }
            text(' ');
            if (t.ran === 4) {
              if (s.girlid === 11) {
                text(
                  "You're threatening me, Ikaanos' most famous rebel, with an ass-rape? Yeah, go ahead. Try me. I'll give you a fight you'll never forget.",
                );
              } else {
                text(
                  "Haha, you're just a pathetic loser. So, you're gonna ass-rape some sense into me? How will that work? You think I'll just stick my butt out? ",
                );
              }
              text(" I'm done here. ");
            }
            text(' ');
            if (t.ran >= 5) {
              text(
                "Try me, asshole. Yeah, go ahead. Try to fuck me and we'll see who's alive when dawn comes. Are you done?",
              );
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.defcount <= 2) {
        t.aff = 4;
        s.scarefactor += 2;
      }
      text(' ');
      if (s.defcount >= 3) {
        t.aff = 2;
        s.scarefactor += 1;
      }
      text(' ');
      if (s.defcount >= 20) {
        t.aff = 1;
      }
      text(' ');
      if (s.willpower >= 40) {
        t.aff += 1;
      }
      text(' ');
      if (s.masterlove >= 60 && setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 19) {
        t.aff += 1;
      }
      text(' ');
      if (t.aff !== 0) {
        html('<br><br>');
        show(s.girlnames, '$girlnames');
        text(' ');
        el('strong', {}, () => {
          text('Affection (-');
          show(t.aff, '_aff');
          text(')');
        });
        text(' toward you has decreased!');
      }
      text(' ');
      if (t.def >= 1) {
        html('<br>Her ');
        el('strong', {}, () => {
          text('Defiance (+');
          show(t.def, '_def');
          text(')');
        });
        text(' has increased!');
        s.defcount += t.def;
        text(' ');
      }
      text(' ');
      s.humiliation += 1;
      text(' ');
      s.masterlove -= t.aff;
      text(' ');
      s.scarefactor += 1;
      text(' ');
      s.happiness -= 1;
      text(' ');
    }
    text(' ');
  }
}
