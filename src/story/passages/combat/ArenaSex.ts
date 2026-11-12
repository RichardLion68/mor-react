// Migrated from Twine passage "ArenaSex".
import { el, html, include, random, s, show, t, text } from '../../api';
import { addmins } from '../../widgets';

export const meta = { name: 'ArenaSex', tags: [] };

export default function p_ArenaSex() {
  t.ran = random(1, 5);
  text(' ');
  t.ran2 = random(1, 4);
  text(' ');
  t.ran3 = random(1, 3);
  text('  ');
  if (s.arsexround >= 0) {
    t.blockall = true;
  }
  text(' ');
  if (s.arsexround === 0) {
    text(' How do you deliver your request to ');
    show(t.npc.girlname, '_npc.girlname');
    text('? ');
  }
  text(' ');
  if (s.arsexround === 1) {
    text(' ');
    include('DiceRolls');
    text(' ');
    if (s.normsuggest === true) {
      s.chance = s.mastercharm;
      t.charm = true;
    }
    text(' ');
    if (s.domsuggest === true) {
      s.chance = s.manipulate;
      t.mani = true;
    }
    text(' ');
    if (s.diff === 1) {
      s.chance += 20;
    }
    text(' ');
    s.chance -= s.skillroll;
    text(' ');
    s.chance -= t.npc.willpower;
    text(' ');
    s.chance += t.npc.masterlove;
    text(' ');
    if (t.npc.respect >= 10) {
      s.chance += 20;
    }
    text(' ');
    if (s.manipulate >= 50) {
      s.chance += 20;
    }
    text(' ');
    if (s.credit >= 500) {
      s.chance += 20;
    }
    text(' ');
    s.chance += t.npc.likesadist;
    text(' ');
    if (t.npc.likesadist >= 40) {
      s.chance += 40;
    }
    text(' ');
    if (t.npc.likesadist <= 19 && s.domsuggest === true) {
      s.chance -= 20;
    }
    text(' ');
    if (s.normsuggest === true) {
      text(' ');
      if (t.ran2 === 1) {
        if (s.justfight >= 0) {
          text('You approach ');
          show(t.npc.girlnames, '_npc.girlnames');
          text(
            ' cell quietly and stand at the door watching as she sponges the grit, blood, and sweat from the arena off her toned body while seated on a low wooden stool. A voyeuristic excitement builds in your groin as you silently watch her washing her firm breasts, pinching her nipples lightly until they stiffen and stand erect. You break the erotic scene by exclaiming:',
          );
        } else {
          text('You walk over to ');
          show(t.npc.girlname, '_npc.girlname');
          text(' and say casually:');
        }
      }
      text(' ');
      if (t.ran2 === 2) {
        if (s.justfight >= 0) {
          show(t.npc.girlname, '_npc.girlname');
          text(
            ' is wiping the sweat and blood off her naked body as you enter her cell. You speak to her in a kind and polite tone:',
          );
        } else {
          text('You walk over to ');
          show(t.npc.girlname, '_npc.girlname');
          text(' and speak out casually:');
        }
      }
      text(' ');
      if (t.ran2 === 3) {
        if (s.justfight >= 0) {
          text('You approach ');
          show(t.npc.girlname, '_npc.girlname');
          text(
            " in her cell located next to the arena. She's still breathing heavily, looks grimy, and is dripping sweat and blood, most of which seems to have come from her opponent. You speak out in a casual tone while watching her heaving chest working like a smith's bellow:",
          );
        } else {
          text('You approach ');
          show(t.npc.girlname, '_npc.girlname');
          text(' with a confident smile and say:');
        }
      }
      text(' ');
      if (t.ran2 === 4) {
        if (s.justfight >= 0) {
          if (s.justfight === 0) {
            text("You're standing inside ");
            show(t.npc.girlnames, '_npc.girlnames');
            text(
              ' cell and find her slumped naked on the edge of her bunk, holding her sweat-covered head with her hands. You speak in a careful tone:',
            );
          } else {
            text('You enter ');
            show(t.npc.girlnames, '_npc.girlnames');
            text(
              ' cell to find her slumped on the edge of the bunk, holding a bloody rag against a deep cut on her thigh. Tears of pain are streaking down her muddy face. You speak out carefully:',
            );
          }
          text(' ');
        } else {
          text('You approach ');
          show(t.npc.girlname, '_npc.girlname');
          text(
            " quietly in her chamber, where she's standing next to one of the windows overlooking the arena floor. You say in a steadfast tone:",
          );
        }
      }
      html('<br><br>');
      el('em', {}, () => {
        text(' ');
        if (s.justfight === 0) {
          text('  ');
          if (t.ran === 1) {
            text(
              "Hey, don’t be sad. You did good, okay? Now, allow me to cheer you up. Strip. Please. (Casual smile). I'll make you forget that stupid fight.",
            );
          }
          text(' ');
          if (t.ran === 2) {
            show(t.npc.girlname, '_npc.girlname');
            text("… Allow me to comfort you. Come on… Let's hit the bed. I promise you'll enjoy this.");
          }
          text(' ');
          if (t.ran === 3) {
            text(
              "Don’t be sad. You'll do better next time. Ehm… I've come here to cheer us both up. I need something for all the money I've lost, and you need some comfort. Come, lay with me.",
            );
          }
          text(' ');
          if (t.ran === 4) {
            text("Forget that stupid fight now and come lay with me. I'll make you happy. I promise.");
          }
          text(' ');
          if (t.ran === 5) {
            text(
              "Let me comfort you. Here… Let's lay down on the bed. That's it. Come here… Take your clothes off. You're gonna enjoy this…",
            );
          }
          text(' ');
        }
        text('   ');
        if (s.justfight === 1) {
          text('  ');
          if (t.ran === 1) {
            text(
              ' You looked so hot out there in the arena! All I could think about was your sweet lips wrapped around my cock!',
            );
          }
          text(' ');
          if (t.ran === 2) {
            text(
              "Congratulations! I knew you could do it! Now let's finish this glorious day with some hot lovemaking. Come on! Let's try that bed over there.",
            );
          }
          text(' ');
          if (t.ran === 3) {
            text(
              "You're so fucking awesome. And now I'm gonna reward you. Come, sleep with me. Let us celebrate this victory!",
            );
          }
          text(' ');
          if (t.ran === 4) {
            text(
              "You're the best fucking Gladiatrix in Ikaanos and I'm so fucking proud of you. Let's celebrate with some serious lovemaking. What do you say, oh great warrior?",
            );
          }
          text(' ');
          if (t.ran === 5) {
            if (t.npc.age <= 19) {
              text(
                "Fucking awesome! So young, but one of Ikaanos' best female warriors. I'm proud of you. So. Now I'm gonna give you a juicy treat. My cock, ramming your body. What do you say? (Cocky smile)",
              );
            } else {
              text("I'm proud of you. Now allow me to show you my gratitude. Strip. You're gonna enjoy this.");
            }
          }
          text(' ');
        }
        text('   ');
        if (s.justfight === undefined || s.justfight === 99) {
          text('  ');
          if (t.ran === 1) {
            text('Well hello, ');
            show(t.npc.girlname, '_npc.girlname');
            text("… I've missed you. I've missed that sweet body of yours. What do you say? Shall we try your bed? ");
            if (t.npc.likesadist <= 19 || t.npc.age <= 18) {
              text('You don’t have to be afraid.');
            }
          }
          text(' ');
          if (t.ran === 2) {
            text(
              'What a nice room you got here… I really like it. How about sanctifying it with some love? Over on that bunk of yours? (Smile)',
            );
          }
          text(' ');
          if (t.ran === 3) {
            text("I've missed you. And I won't leave until I've gotten a taste of my most precious slave. ");
            if (s.avatars >= 1) {
              text('That girl I have running around at home, ');
              show(s.girlname, '$girlname');
              text("… She's nothing compared to you! ");
              if (s.slave1state >= 1) {
                text("Hehe, oops, I hope she didn’t hear me. She's right outside the door!");
              }
            }
          }
          text(' ');
          if (t.ran === 4) {
            text('Have you missed me? I’ve sure missed you, ');
            show(t.npc.girlname, '_npc.girlname');
            text(
              ". Now let's do something about that, shall we? Get those clothes off and sleep with me. I know you want it. ",
            );
            if (t.npc.masterlove >= 70) {
              text("I know you've been craving my cock… (Confident smile)");
            }
          }
          text(' ');
          if (t.ran === 5) {
            text(
              "It's so hot knowing you're one of the gladiators here. It makes this guy so fucking horny. Now, maybe it's your turn to show some gratitude? Gratitude over me… letting you stay here at this prestigious school? (Smile)",
            );
          }
          text(' ');
        }
        text('     ');
      });
      text('         ');
    }
    text('     ');
    if (s.domsuggest === true) {
      text('   ');
      if (t.ran2 === 1) {
        if (s.justfight >= 0) {
          text('You step right up to ');
          show(t.npc.girlname, '_npc.girlname');
          text(
            ", who's standing close to a bucket of warm water that she uses to wash the grime off from her recent fight. She looks up at you with tired eyes as you speak dominantly:",
          );
        } else {
          text('You walk over to the window inside ');
          show(t.npc.girlnames, '_npc.girlnames');
          text(
            ' chamber and look out over the sand of the arena outside. You speak dominantly, with your back turned against her:',
          );
        }
      }
      text(' ');
      if (t.ran2 === 2) {
        if (s.justfight >= 0) {
          show(t.npc.girlname, '_npc.girlname');
          text(
            ' has just barely survived a tough match against a popular opponent and lies completely wasted on her bunk opposite the window. That doesn’t stop you from walking over to the exhausted female and pulling her up toward you.',
          );
        } else {
          text('You walk up toward ');
          show(t.npc.girlname, '_npc.girlname');
          text(' and stare at her dominantly:');
        }
      }
      text(' ');
      if (t.ran2 === 3) {
        if (s.justfight >= 0) {
          show(t.npc.girlname, '_npc.girlname');
          text(
            ' is busy washing the grime and sweat away from her face as you walk over to her and exclaim dominantly:',
          );
        } else {
          text('You look at ');
          show(t.npc.girlname, '_npc.girlname');
          text(' with power-hungry eyes and exclaim:');
        }
      }
      text(' ');
      if (t.ran2 === 4) {
        if (s.justfight >= 0) {
          show(t.npc.girlname, '_npc.girlname');
          text(
            ' is wiping away the grime and blood from her face as you approach her from behind. You spin the startled girl around and say out loud:',
          );
        } else {
          text('You walk into ');
          show(t.npc.girlnames, '_npc.girlnames');
          text(' personal space and almost push her up against the wall while exclaiming:');
        }
      }
      html('<br><br>');
      el('em', {}, () => {
        text(' ');
        if (s.justfight === 0) {
          text(' ');
          if (t.ran === 1) {
            text(
              "Hey, cheer up! What doesn't kill you makes you stronger, right? Actually I made time in my busy schedule to drop in and fuck YOU, so just lie back and spread your legs! Come on. Get on the bed!",
            );
          }
          text(' ');
          if (t.ran === 2) {
            text(
              "That was lousy, and unbelievably sloppy. We got some training to do. But first, I'm gonna fuck your brains out. As a punishment.",
            );
          }
          text(' ');
          if (t.ran === 3) {
            text("You've made a fool out of me. And our house. Spread your legs. I'm gonna punish you for this.");
          }
          text(' ');
          if (t.ran === 4) {
            text("I'm disappointed, ");
            show(t.npc.girlname, '_npc.girlname');
            text(", and you're gonna make it up to me. Get over to the bed! Now");
            if (t.npc.age <= 19 && s.masterage >= 40) {
              text(' young lady');
            }
            text("! I'm gonna fuck you raw!");
          }
          text(' ');
          if (t.ran === 5) {
            text("I'm not impressed, ");
            if (t.npc.age <= 19) {
              text('young lady');
            } else {
              show(t.npc.girlname, '_npc.girlname');
            }
            text(". At least you're good enough to take my cock. Strip and get on the bed. Now!");
          }
          text(' ');
        }
        text('   ');
        if (s.justfight === 1) {
          text(' ');
          if (t.ran === 1) {
            if (t.npc.body <= 2) {
              text(
                "Watching those little titties bouncing around out there made me so fucking horny. Now I'm gonna taste the whole package. Strip!",
              );
            } else {
              text("My fabulous gladiatrix. You won! Now I'm gonna fuck your brains out, and you're gonna like it.");
            }
          }
          text(' ');
          if (t.ran === 2) {
            text(
              "Just knowing I have Ikaanos' best gladiatrix wrapped around my cock makes me incredibly horny. Yeah, that's right. Don’t think you can run away from your duties just because I've assigned you to the arena. Strip. ",
            );
            if (t.npc.body <= 2 && s.masterage >= 40) {
              text('I wanna taste those little titties you have there.');
            }
          }
          text(' ');
          if (t.ran === 3) {
            text("Congratulations! I'm so proud of you, ");
            show(t.npc.girlname, '_npc.girlname');
            text(". I'm gonna reward you. With my throbbing hardon. Strip!");
          }
          text(' ');
          if (t.ran === 4) {
            text(
              "(Snicker) I bet that crowd would be jealous if they knew I was about to fuck the winner of today's main fight. Mmh… You make me so fucking horny. Strip for me!",
            );
          }
          text(' ');
          if (t.ran === 5) {
            text('Now get that armor off and spread your ');
            if (s.body <= 2) {
              text('little');
            }
            text(" legs. You're gonna get the pounding of a lifetime.");
          }
          text(' ');
        }
        text('   ');
        if (s.justfight === undefined || s.justfight === 99) {
          text(' ');
          if (t.ran === 1) {
            text(
              "Well, well, my favorite fuck-girl. Taking it easy over here in the warrior quarters… I've missed you. I've missed your cunt. Strip. I've come to fuck you.",
            );
          }
          text(' ');
          if (t.ran === 2) {
            text("Look at me. Look at your Master... That's it. Now, strip. I'm gonna fuck you. ");
          }
          text(' ');
          if (t.ran === 3) {
            text(
              "Don’t think you can slack off from serving your master just because you're here in the arena. I'll swing by and fuck you every day if I have to. We need to keep that pussy wet and ready, don’t you think? Now strip!",
            );
          }
          text(' ');
          if (t.ran === 4) {
            text(
              "You're such a sweet girl. Now strip, bend over and spread your butt-cheeks for me. I wanna inspect my property. ",
            );
            s.inspectbutt = true;
          }
          text(' ');
          if (t.ran === 5) {
            text(
              "I think it's time to remind you of your utmost duty. That is, to satisfy your master. Strip and make yourself ready! ",
            );
            if (t.npc.age <= 19 && s.masterage >= 34) {
              text('Now, young lady!');
            }
          }
          text(' ');
        }
        text('     ');
      });
      text('           ');
    }
    html('<br><br>');
    t.ran = random(1, 5);
    if (s.chance <= 0) {
      text(' ');
      delete s.inspectbutt;
      text(' ');
      include('Fail');
      html('<br><br>');
      el('strong', {}, () => {
        show(t.npc.girlname, '_npc.girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.npc.willpower >= 40) {
          text(' ');
          if (s.domsuggest === true) {
            text(' ');
            if (t.ran === 1) {
              text('What are you implying? That you can… just… use me? No way. Not gonna happen. ');
              if (s.justfight >= 0) {
                text("Besides, I've got wounds to heal.");
              }
            }
            text(' ');
            if (t.ran === 2) {
              text("Are you for real? That's not gonna happen. Get outta here!");
            }
            text(' ');
            if (t.ran === 3) {
              if (s.justfight === 0) {
                text(
                  "I'm sorry if I'm not your perfect little… “Gladiatrix”… But that doesn’t mean that I just have to take your shit like that! The answer is no!",
                );
              } else {
                text('I don’t like that tone, okay? The answer is no!');
              }
            }
            text(' ');
            if (t.ran === 4) {
              text(
                "No, that's not gonna happen. Now please, get out, I need to wash myself. Brutus wants all girls in the arena in ten minutes.",
              );
            }
            text(' ');
            if (t.ran === 5) {
              text(
                "Sorry to disappoint you, asshole, but I'm busy so you'll have to come back another time… (Cocky smile) ",
              );
              if (s.justfight === 1) {
                text("And that's not how you should speak to today’s champion!");
              }
            }
            text(' ');
          } else {
            text(' ');
            if (t.ran === 1) {
              text("How kind of you (fake laughter). But no. That's not gonna happen. I'm too sweaty anyway.");
            }
            text(' ');
            if (t.ran === 2) {
              text(
                "Damn it. I forgot to take the pill… We don’t wanna risk anything. I'm so sorry, but this snatch is closed today.",
              );
            }
            text(' ');
            if (t.ran === 3) {
              text('Not gonna happen. Sorry. I need to focus on my training and not on serving some ');
              if (s.masterage >= 40) {
                text("old dude's");
              } else {
                text("guy's");
              }
              text(' manhood.');
            }
            text(' ');
            if (t.ran === 4) {
              text(
                "Sex? Now? Are you for real? No fucking way. Not gonna happen. I'm too tired, too sweaty and not at all up for it.",
              );
            }
            text(' ');
            if (t.ran === 5) {
              text('Haha, seriously? No way. I need to get some rest.');
            }
            text(' ');
          }
          text(' ');
        } else {
          text(' ');
          if (s.domsuggest === true) {
            text(' ');
            if (t.ran === 1) {
              text("Please… Don't speak like that… I… We're not allowed to have sex here, so, that's a no. Okay?");
            }
            text(' ');
            if (t.ran === 2) {
              text(
                "You… You don’t have to speak like that. It's not gonna get you what you want anyway. Please… Can you just leave me alone?",
              );
            }
            text(' ');
            if (t.ran === 3) {
              text("I… I don’t have to take this. The answer's no! Okay? We're not supposed to fuck in here anyway.");
            }
            text(' ');
            if (t.ran === 4) {
              text('Are you seriously gonna have that attitude here? ');
              if (s.justfight === 1) {
                text('After I won that fight and all?');
              } else {
                text("I'm completely wasted.");
              }
              text(" Sorry, but the answer's no.");
            }
            text(' ');
            if (t.ran === 5) {
              text(
                "Sorry to disappoint you but I… I just can't. I don’t have the strength. Please forgive me. Oh, I think I hear the calling bell. I need to go. ",
              );
            }
            text(' ');
          } else {
            text(' ');
            if (t.ran === 1) {
              text(
                "I… I know what you want from me but… that's not gonna happen right now because… because I have an upcoming training session, okay? So, please…",
              );
            }
            text(' ');
            if (t.ran === 2) {
              text(
                'What was that? I think I heard the summoning bell. I need to get out or Philip will have me lashed. Sorry… ',
              );
              show(t.npc.callname, '_npc.callname');
              text('. Another day perhaps.');
            }
            text(' ');
            if (t.ran === 3) {
              text("Ehm… No, please. I don’t wanna do that. I smell. I'm too sweaty. Another day perhaps.");
            }
            text(' ');
            if (t.ran === 4) {
              text(
                "Sorry, I forgot to take my TotaLube pill. So… We don't wanna risk anything now that I'm here. Another day. Okay?",
              );
            }
            text(' ');
            if (t.ran === 5) {
              text(
                "No… Ehm, that would just be… awkward. Philip and Brutus can hear us and it's forbidden to violate the fighters. ",
              );
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
      });
      html('<br><br>');
      el('strong', {}, () => {
        show(t.npc.girlname, '_npc.girlname');
        text(
          " refuses! It's probably best not to cause a scene here that would display her insubordination and your inability to produce obedient slaves.",
        );
      });
      text(' ');
      s.refuse = true;
      text(' ');
    }
    text('       ');
    if (s.chance >= 1) {
      text(' ');
      include('Success');
      html('<br><br>');
      el('strong', {}, () => {
        show(t.npc.girlname, '_npc.girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.npc.likesadist <= 39) {
          text(' ');
          if (s.domsuggest === true) {
            text(' ');
            if (t.npc.willpower >= 5) {
              text(' ');
              t.npc.masterlove -= 1;
              t.npc.scarefactor += 1;
              text(' ');
              if (t.ran === 1) {
                text("Why… Why are you… Speaking to me like that? Well, alright… I guess things can't get any worse.");
              }
              text(' ');
              if (t.ran === 2) {
                text(
                  "Please… Don’t… Okay, let's do it… Quietly. We're not allowed to have boyfriends here. Just so you know…",
                );
              }
              text(' ');
              if (t.ran === 3) {
                text(
                  "Are… I… Are you sure? Philip says we can't bring boys in here. But I guess… If we do it quietly… Please, don’t… Don’t rape me. They'll hear it.",
                );
              }
              text(' ');
              if (t.ran === 4) {
                text("I… I guess… I guess it's my duty… Well, okay. A quick one. But please be careful.");
              }
              text(' ');
              if (t.ran === 5) {
                text("Please, don’t… Don’t speak to me like that. I'll do it, okay? Just be quiet.");
              }
              text(' ');
            } else {
              text(' ');
              if (t.ran === 1) {
                text("Of… Of course, Master. I'm always ready to… satisfy you.");
              }
              text(' ');
              if (t.ran === 2) {
                text('Yes, ');
                show(t.npc.callname, '_npc.callname');
                text(". I'm ready to satisfy you. I know it's my duty.");
              }
              text(' ');
              if (t.ran === 3) {
                text('Yes, ');
                show(t.npc.callname, '_npc.callname');
                text(". I'm ready.");
              }
              text(' ');
              if (t.ran === 4) {
                text("I'm always ready to satisfy you, ");
                show(t.npc.callname, '_npc.callname');
                text('. You know that.');
              }
              text(' ');
              if (t.ran === 5) {
                text('Yes of course, ');
                show(t.npc.callname, '_npc.callname');
                text(". I'm always ready.");
              }
              text(' ');
            }
            text(' ');
          } else {
            text(' ');
            if (t.ran === 1) {
              if (t.npc.willpower <= 5) {
                text('I want you to be proud of me, Master. In every possible way. (Smile)');
              } else {
                text("Well… That doesn’t sound too bad. I sure could use it after all I've gone through.");
              }
            }
            text(' ');
            if (t.ran === 2) {
              text(' ');
              if (t.npc.willpower <= 15) {
                text('Al… Alright, whatever you say, ');
                show(t.npc.callname, '_npc.callname');
                text('. ');
                if (s.justfight === 0) {
                  text("I'm sorry if I've disappointed you in any way.");
                }
              } else {
                text("Alright… I'm feeling very lonely here anyway. ");
                if (t.npc.masterlove >= 70) {
                  text('And I miss you. Terribly!');
                }
              }
              text(' ');
            }
            text(' ');
            if (t.ran === 3) {
              text('I guess we could do that. But just be quiet, okay? Philip will lash my ass if he finds out.');
            }
            text(' ');
            if (t.ran === 4) {
              text('Okay but we have to be really quiet. They don’t allow boyfriends in here for some reason.');
            }
            text(' ');
            if (t.ran === 5) {
              text('Sure. But… But please be gentle. No loud noises. The other girls will hear us.');
            }
            text(' ');
          }
          text(' ');
        } else {
          text(' ');
          if (t.ran === 1) {
            text(
              'Oh I love it when you speak to me like that. Coming here… Fucking me raw… Despite all the pain I suffer through in a place like this.',
            );
          }
          text(' ');
          if (t.ran === 2) {
            text('Oh… Yes, of course, ');
            show(t.npc.callname, '_npc.callname');
            text('. My body is made to please you. Both on the arena floor and in the bunk over here.');
          }
          text(' ');
          if (t.ran === 3) {
            text("My pussy's all wet and juicy, ");
            show(t.npc.callname, '_npc.callname');
            text('. Take me. Take me hard.');
          }
          text(' ');
          if (t.ran === 4) {
            text('Yes, of course, ');
            show(t.npc.callname, '_npc.callname');
            text(
              ". I can't stop thinking about that huge cock of yours when I'm out fighting the other girls. I've been waiting for you.",
            );
          }
          text(' ');
          if (t.ran === 5) {
            text("You know that I'm your slave in every way, ");
            show(t.npc.callname, '_npc.callname');
            text(". I'm naked and ready for you.");
          }
          text('   ');
        }
        text(' ');
      });
      html('<br><br>');
      show(t.npc.girlname, '_npc.girlname');
      text(' strips naked and readies herself for the upcoming session. ');
      if (t.npc.likesadist >= 40 || t.npc.willpower <= 9) {
        text("You're delighted to see that she obviously knows her place as your slave.");
      }
      text(' ');
      if (t.npc.willpower >= 10 && t.ran === 5 && s.domsuggest === true) {
        html('<br><br>');
        el('strong', {}, () => {
          text("The girl's WILLPOWER has decreased!");
          t.npc.willpower -= 1;
          text(' ');
        });
      }
      text('   ');
    }
    text('   ');
  }
  text('     ');
  if (s.arsexround === 2) {
    text(' ');
    include('DiceRolls');
    text('   ');
    s.chance = 0;
    text(' ');
    s.chance -= s.skillroll;
    text(' ');
    if (t.npc.likepussy <= 20) {
      s.chance -= 10;
    }
    text(' ');
    if (t.npc.likeoral <= 20) {
      s.chance -= 10;
    }
    text(' ');
    if (t.npc.likepussy >= 60) {
      s.chance += 15;
    }
    text(' ');
    if (t.npc.likeoral >= 60) {
      s.chance += 15;
    }
    text(' ');
    if (t.npc.traitnymfo >= 51) {
      s.chance += 50;
    }
    text(' ');
    s.chance += t.npc.likesadist;
    text(' ');
    if (t.npc.masterlove >= 60) {
      s.chance += 10;
    }
    text(' ');
    if (t.npc.masterlove >= 80) {
      s.chance += 20;
    }
    text(' ');
    if (t.npc.happiness >= 60) {
      s.chance += 10;
    }
    text(' ');
    if (t.npc.age <= 19 && s.masterage >= 40) {
      s.chance -= 15;
    }
    text(' ');
    if (s.mastercharm >= 50) {
      s.chance += 20;
    }
    text(' ');
    t.event = true;
    text(' ');
    addmins(12);
    text(' ');
    s.daycount += 2;
    text('   ');
    if (s.normsuggest === true) {
      text('  ');
      t.npc.virgin = false;
      text('  ');
      if (t.ran === 1) {
        text('You place yourself behind ');
        show(t.npc.girlname, '_npc.girlname');
        text(
          " on the narrow bunk that's nailed to the stone wall next to a dying fireplace. Her naked body trembles as you force your ",
        );
        if (s.cock >= 3) {
          text('massive');
        }
        text(
          ' cock through her pussy lips and bury its entire length inside her womb. Then, gently, but determinedly, you rock her body with what feels like a thousand thrusts, while tasting her ',
        );
        if (s.justfight >= 0) {
          text('bruised');
        } else {
          text('sweaty');
        }
        text(' neck with your slithering tongue.');
      }
      text(' ');
      if (t.ran === 2) {
        text(
          'You lift her into the bunk, drop your pants, and mount her positioning her legs over your shoulders. Her pussy is already soaking wet, either from arousal or from sweat, and your thick cock slams into her without resistance.',
        );
      }
      text(' ');
      if (t.ran === 3) {
        text('You pull ');
        show(t.npc.girlname, '_npc.girlname');
        text(
          ' gently toward you and kiss her passionately until she succumbs to your intimate initiative. The heated moment continues in her bunk, where you penetrate her ',
        );
        if (s.age <= 19) {
          text('teenage');
        } else {
          text('warm');
        }
        text(
          " pussy with a long, thorough thrust that stops right above her cervix. The following ten minutes are delightfully pleasant and you get a taste of every part of your slave's body as you move your hands over her butt, back and trembling thighs. ",
        );
      }
      text(' ');
      if (t.ran === 4) {
        text('The next fifteen minutes are delightfully pleasant as you get to taste every part of your ');
        if (s.age <= 19) {
          text('young');
        }
        text(" slave. You're blessed with her lips running meticulously over your ");
        if (s.masterfilth <= 19) {
          text('sweaty');
        }
        text(
          ' cockhead and then are allowed to bury your tongue deep between her pussy lips. But the dance moves to the next stage when you plow through her labia and start ramming her cunt with your throbbing hardon.',
        );
      }
      text(' ');
      if (t.ran === 5) {
        text("You feel that you're indeed a lucky man as you lay down beside ");
        show(t.npc.girlname, '_npc.girlname');
        text(
          " on her bunk and start rubbing her stiffening nipples. You're all over her in a matter of minutes and churn through her pussy lips with careful determination, which signals the climax of the glorious fifteen minutes you get to spend with your ",
        );
        if (t.npc.age <= 19) {
          text('young');
        }
        text(' slave.');
      }
      html('<br><br>');
      if (s.chance >= 1) {
        text(' ');
        t.npc.arousal += 2;
        text(' ');
        t.npc.happiness += 1;
        text(' ');
        t.npc.masterlove += 1;
        text(' ');
        include('Success');
        s.sexyfeel = 1;
        html('<br><br>');
        if (t.ran2 === 1) {
          text(
            'The girl seems genuinely excited and aroused herself, obviously taken by the act and enjoying every moment of it.',
          );
        }
        text(' ');
        if (t.ran2 === 2) {
          text(
            "There's no question about the girl's feelings toward you – she's genuinely aroused and moans from pleasure as you carefully handle her body with your manhood.",
          );
        }
        text(' ');
        if (t.ran2 === 3) {
          text("You notice that the girl's genuinely aroused and enjoys every moment of being with her master today.");
        }
        text(' ');
        if (t.ran2 === 4) {
          text(
            " There's no doubt about the girl’s aroused state when she screams triumphantly after your determined assault triggers a massive orgasm! A burst of fluid from her convulsing vagina soaks your balls after only ten deep thrusts and it continues to move like a hungry mouth over your penis for several minutes.",
          );
        }
        html('<br><br>');
        show(t.npc.girlnames, '_npc.girlnames');
        html(' <strong>Happiness</strong> and <strong>Affection</strong> toward you have increased! ');
      } else {
        text(' ');
        include('Fail');
        s.sexyfeel = 0;
        html('<br><br>');
        if (t.ran2 === 1) {
          text(
            "The girl utters her disgust on several occasions. You've managed to persuade her into doing this, but it's clear that she's offered herself with the sole purpose of satisfying your desires for her ",
          );
          if (t.npc.age <= 19) {
            text('young');
          }
          text(' body.');
        }
        text(' ');
        if (t.ran2 === 2) {
          text(
            'The girl is unfortunately not on the same level as you right now. She closes her eyes and tries to escape this ordeal instead of enjoying it.',
          );
        }
        text(' ');
        if (t.ran2 === 3) {
          text('Unfortunately, the few strains of arousal that ');
          show(t.npc.girlname, '_npc.girlname');
          text(
            ' shows are probably fake. Her face is more distorted by pain than enjoyment, and you feel her body stiffening more and more the longer you continue fucking her.',
          );
        }
        text(' ');
        if (t.ran2 === 4) {
          text(
            "The girl shrieks from pain several times and you finally understand that she's far away from enjoying herself. Her entire body begs you to finish this as quickly as possible.",
          );
        }
        text(' ');
      }
      html('<br><br><strong><em>Suddenly, you feel a strong urge to cum!</em></strong>   ');
    }
    text('     ');
    if (s.domsuggest === true) {
      text(' ');
      t.npc.pussywear += 7;
      text(' ');
      t.npc.pain += 2;
      text(' ');
      t.npc.virgin = false;
      text('   ');
      if (t.ran === 1) {
        text(' ');
        if (s.inspectbutt === true && t.npc.willpower <= 30) {
          show(t.npc.girlname, '_npc.girlname');
          text(
            ' does as you commanded her. She turns around and spreads her butt wide open with her hands, while looking callously into the stone wall in front of her. You take the opportunity to impale the girl with a savage thrust that slams your ball-sack against her pussy lips. And the brutality continues for ten sweaty minutes as you hammer your ',
          );
          show(t.callit, '_callit');
          text("'s pussy.");
        } else {
          text('You push ');
          show(t.npc.girlname, '_npc.girlname');
          text(
            ' down on her knees and unbutton your pants while looking at her dominantly. It takes a couple of seconds of churning before your cock plows through her lips and slides over her tongue. But the sloppy blowjob ends after only two minutes when you pull the girl up, spin her around and thrust your cock deep into her womb. What follows is a wonderful five minutes of yelping, moaning and splashing sounds from when your sweaty body connects with ',
          );
          show(t.npc.girlnames, '_npc.girlnames');
          text(' as you hammer her savagely over and over.');
        }
        text(' ');
      }
      text(' ');
      if (t.ran === 2) {
        if (s.inspectbutt === true && t.npc.willpower <= 30) {
          text('Obediently, or just being overly-horny, ');
          show(t.npc.girlname, '_npc.girlname');
          text(
            ' turns around and displays her butt crack by splitting it open with her hands. You take the opportunity to ram her cunt with a deep, thorough thrust that pushes her up against the cold stone wall. And the act continues there, with her warm body bouncing against the rocks as you hammer it with your cock over and over.',
          );
        } else {
          text('You pull ');
          show(t.npc.girlname, '_npc.girlname');
          text(
            " towards the bunk, while holding her by the throat, and throw the gasping girl down on the wooden boards before jumping her like a predator. Your cock finds its way past her pussy lips, shivering from either excitement or fear of what you might do next. And there's very little thought of anything else than your own gratification for the next ten minutes as you hammer her flailing body with an endless barrage of savage thrusts.",
          );
        }
        text(' ');
      }
      text(' ');
      if (t.ran === 3) {
        text('After removing ');
        show(t.npc.girlnames, '_npc.girlnames');
        text(
          ' loin cloth, you grab the girl by the neck and push her down onto the bunk so that her butt is spread wide open in front of you. Your cock finds its way into her womb in one deep thrust that causes her to utter a muffled scream of pain. The next 12 minutes are brutal as you continue to hammer her tight pussy with your shaft, over and over, without giving your slave even a second of rest.',
        );
      }
      text(' ');
      if (t.ran === 4) {
        text('You lead ');
        show(t.npc.girlname, '_npc.girlname');
        html(
          ' over to the bunk bed, with a firm hand around her neck, and bend the stiff girl over the wooden planks to make her pussy more accessible.<br>' +
            '<br>' +
            'The following 15 minutes are mechanical, brutal and devoid of any loving intimacy from your side. You thrust ',
        );
        show(t.npc.girlname, '_npc.girlname');
        text(
          " viciously while holding her hair bent upward so that she's forced to push her butt-cheeks against you. This enables you to reach the deepest parts of her womb, which are warm, soft and delightfully wet.",
        );
      }
      text(' ');
      if (t.ran === 5) {
        show(t.npc.girlname, '_npc.girlname');
        html(
          ' spends the first five minutes down on her knees working your cock, and you keep a firm grasp of the back of her head so that she doesn’t slack or take an unallowed breather while performing her duties. <br>' +
            "<br><strong>You:</strong> <em>That's it. Good girl. Now spread your legs on the bunk!</em><br><br>" +
            ' Quietly, ',
        );
        show(t.npc.girlname, '_npc.girlname');
        text(
          " follows your command and gives you access to the warmth between her legs, which you hammer with selfish hunger for well over ten minutes. It's delightful, in every way; like eating an expensive dish at The Golden Dragon restaurant. ",
        );
      }
      html('<br><br>');
      if (s.chance >= 1) {
        text(' ');
        include('Success');
        t.npc.arousal += 2;
        s.sexyfeel = 1;
        html('<br><br>');
        if (t.ran2 === 1) {
          text(
            "The girl is obviously turned on by your brutality as you're able to catch her smiling and moaning on several occasions. ",
          );
        }
        text(' ');
        if (t.ran2 === 2) {
          text("You've turned the girl on with your brutality and she seems to appreciate this wholeheartedly.");
        }
        text(' ');
        if (t.ran2 === 3) {
          text(
            "The girl's appreciation is obvious – the streaming pussy-juice on her thighs, the aroused moans and her convulsing cunt that squeezes your shaft like a mouth.",
          );
        }
        text(' ');
        if (t.ran2 === 4) {
          text(
            "The girl's moans, convulsing body and hungry kisses are all signs that she appreciates when you manhandle her like this. She's completely synchronized with your act.",
          );
        }
        text(' ');
      } else {
        text(' ');
        s.sexyfeel = 0;
        text(' ');
        include('Fail');
        t.npc.arousal -= 2;
        t.npc.masterlove -= 2;
        t.npc.happiness -= 3;
        t.npc.scarefactor += 1;
        t.npc.pussywear += 2;
        html('<br><br>');
        if (t.ran2 === 1) {
          text(
            "Your brutality leaves the girl severely exhausted and there's not even the slightest hint that she's enjoying this.",
          );
        }
        text(' ');
        if (t.ran2 === 2) {
          text(
            "The girl's helpless yelps and painful shrieks are clear indications that she's not enjoying herself. This is indeed a one-man show.",
          );
        }
        text(' ');
        if (t.ran2 === 3) {
          text("The girl remains stiff throughout the act. It's obvious that she's not enjoying any of this.");
        }
        text(' ');
        if (t.ran2 === 4) {
          text("The girl's constant shivers and pitiful yelps indicate that she's not enjoying herself at all. ");
        }
        text(' ');
      }
      html('<br><br>');
      el('strong', {}, () => {
        text('Suddenly, you feel a strong urge to splatter poor ');
        show(t.npc.girlname, '_npc.girlname');
        text(' with your cum!');
      });
      text('   ');
    }
    text('       ');
  }
  text('       ');
  if (s.arsexround === 3) {
    text('      ');
    if (s.facecum === true) {
      text('  ');
      t.npc.cumface += 1;
      text(' ');
      if (t.ran === 1) {
        text('You pull out from ');
        show(t.npc.girlname, '_npc.girlname');
        text(', move your cock up to her face, and paint it with a huge load of hot manjuice.');
      }
      text(' ');
      if (t.ran === 2) {
        text('You leave ');
        show(t.npc.girlnames, '_npc.girlnames');
        text(
          ' shivering pussy and push her down on the floor before splattering her surprised face with a whitish goo of manjuice.',
        );
      }
      text(' ');
      if (t.ran === 3) {
        text('You decide to pull out from ');
        show(t.npc.girlname, '_npc.girlname');
        text(' and paint her face with a sick load of bubbling manjuice.');
      }
      text(' ');
      if (t.ran === 4) {
        text('You stop thrusting ');
        show(t.npc.girlname, '_npc.girlname');
        text(
          ' when you feel the precum tunneling its way up your shaft and move your manhood right in front of her face, which you splatter with a steaming load of manjuice.',
        );
      }
      text(' ');
      if (t.ran === 5) {
        text('You pull out of ');
        show(t.npc.girlnames, '_npc.girlnames');
        text(' pussy, throw her down on the stone floor and spray her face with a large load of white cum.');
      }
      html('<br><br>');
      if (s.sexyfeel === 1) {
        text(' ');
        if (t.ran2 === 1) {
          text(
            'The girl, still aroused by your previous act, takes the load with her mouth open and eyes shut, allowing you to degrade her up until the very last squirt, that streams down over her naked body.',
          );
        }
        text(' ');
        if (t.ran2 === 2) {
          text(
            "The girl takes it, just like that, and starts smearing the sticky goo all over her body with her hands even before the last squirts leave your shaft. She realizes too late that the mess will be hard to wash off with just the bucket of cold water that she's access to.",
          );
        }
        text(' ');
        if (t.ran2 === 3) {
          text(
            'The girl doesn’t move away from the shower of spunk, and allows you to finish all over her without any physical resistance.',
          );
        }
        text(' ');
        if (t.ran2 === 4) {
          text('And the girl just takes it, still obviously aroused from your earlier session.');
        }
        html('<br><br>');
        el('strong', {}, () => {
          show(t.npc.girlname, '_npc.girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (t.npc.masterlove >= 60 || t.npc.likesadist >= 40 || t.npc.traitperv >= 50) {
            text(' ');
            if (t.ran2 === 1) {
              text("Mmh… Yesss… I've missed your spunk so much…");
            }
            text(' ');
            if (t.ran2 === 2) {
              text('Ooh… GOD… Fuck… Yeah…');
            }
            text(' ');
            if (t.ran2 === 3) {
              text('Mmh… (Smiling) I really need a shower now…');
            }
            text(' ');
            if (t.ran2 === 4) {
              text('That was… Wow… Mmh… I like it when you treat me like that.');
            }
            text(' ');
          } else {
            text(' ');
            if (t.ran2 === 1) {
              text('Fuuuck… Shit… That was… Special…');
            }
            text(' ');
            if (t.ran2 === 2) {
              text('Oow… Fuck…');
            }
            text(' ');
            if (t.ran2 === 3) {
              text('Yeew… Shit…');
            }
            text(' ');
            if (t.ran2 === 4) {
              text('(Gasping)');
            }
            text(' ');
          }
          text(' ');
        });
        text('     ');
      } else {
        text(' ');
        if (t.ran2 === 1) {
          text('The girl cries out in shock, feeling both disgusted and humiliated by your heinous act.');
        }
        text(' ');
        if (t.ran2 === 2) {
          text(
            'The girl screams out and tries to get away from the mess by pushing your legs away. Most of the viscous fluid still ends up over her body, however.',
          );
        }
        text(' ');
        if (t.ran2 === 3) {
          text('The girl cries out in shock and terror.');
        }
        text(' ');
        if (t.ran2 === 4) {
          text('The girl shrieks from shock and nausea as the semen slithers into every crevice of her shaking body.');
        }
        html('<br><br>');
        el('strong', {}, () => {
          show(t.npc.girlname, '_npc.girlname');
          text(':');
        });
        text(' ');
        if (t.npc.willpower >= 20 && t.npc.likesadist <= 29) {
          text(' ');
          t.npc.masterlove -= 2;
          text(' ');
          t.npc.happiness -= 2;
          text(' ');
          t.npc.scarefactor += 1;
          text('   ');
          el('em', {}, () => {
            text(' ');
            if (t.ran2 === 1) {
              text('What the fuck!? Are you insane?');
            }
            text(' ');
            if (t.ran2 === 2) {
              text('What the hell? Fuck! Asshole!');
            }
            text(' ');
            if (t.ran2 === 3) {
              text('Are you fucking insane! What the hell? Asshole. Was that really necessary?');
            }
            text(' ');
            if (t.ran2 === 4) {
              text("Yeew! What the hell man? Are you fucking insane? It's all over me!");
            }
            text(' ');
          });
          html('<br><br>');
          if (t.ran3 === 1) {
            text(
              "The girl's severely shocked by your display of lewdness but doesn’t offer any more complaints other than a deadly silence as she tries to clear herself from the manjuice that keeps streaming down all over her body.",
            );
          }
          text(' ');
          if (t.ran3 === 2) {
            text(
              "The girl glares at you, hatefully, before moving over to the bucket of water where she tries to get rid of the manjuice you've just blessed her with. She doesn’t say anything more in response to your heinous act.",
            );
          }
          text(' ');
          if (t.ran3 === 3) {
            text(
              'The girl shakes the worst parts off her body before moving over to the bucket of water, which she uses to rinse the remaining stains away from her face.',
            );
          }
          text('   ');
        } else {
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (t.ran2 === 1) {
              text('Mh… Than… Thank (cough) Thank you, ');
              show(t.npc.callname, '_npc.callname');
              text(". I've missed that.");
            }
            text(' ');
            if (t.ran2 === 2) {
              text('Mmh… (coughing) I… I love your spunk soooo much. Thank you.');
            }
            text(' ');
            if (t.ran2 === 3) {
              text('Than… (Cough) Thank you for gracing me with your spunk, ');
              show(t.npc.callname, '_npc.callname');
              text('. ');
              if (t.npc.likesadist <= 19) {
                text('(Quiet sobbing)');
              }
            }
            text(' ');
            if (t.ran2 === 4) {
              text("Mmh… I hope… I hope you're satisfied now, ");
              show(t.npc.callname, '_npc.callname');
              text(' (Cough). After using your obedient slave like this.');
            }
            text(' ');
          });
          html('<br><br>');
          if (t.ran3 === 1) {
            text(
              'Smiling, either obediently or submissively, the girl moves over to the bucket of water and starts to rinse away the worst stains from her face.',
            );
          }
          text(' ');
          if (t.ran3 === 2) {
            text(
              "The girl smiles while standing up and works the remaining wet stains of spunk into her skin. She doesn’t intend to wash it off, at least not as long as you're here.",
            );
          }
          text(' ');
          if (t.ran3 === 3) {
            text(
              'Obediently, the girl begins to rub the worst stains into her skin, while looking at you submissively. What a good slave.',
            );
          }
          text('     ');
        }
        text('     ');
      }
      text('     ');
    } else {
      text('      ');
      t.npc.cumpussy += 1;
      text(' ');
      if (t.ran === 1) {
        text('You fill ');
        show(t.npc.girlnames, '_npc.girlnames');
        text(
          " womb with a large load of hot jism that'll trickle out from her pussy for at least a couple of hours, reminding her of the moment you've just shared.",
        );
      }
      text(' ');
      if (t.ran === 2) {
        text('You leave a surprisingly large load of hot jizz inside ');
        show(t.npc.girlnames, '_npc.girlnames');
        text(
          ' womb and fall back beside her on the uncomfortable bunk bed while breathing heavily from the recently ended lovemaking.',
        );
      }
      text(' ');
      if (t.ran === 3) {
        text('You scream out loud while injecting ');
        show(t.npc.girlnames, '_npc.girlnames');
        text(
          " womb with a sickening load of hot cum that'll trickle out from her pussy for hours after you've left the arena.",
        );
      }
      text(' ');
      if (t.ran === 4) {
        text('You moan like a bull while filling ');
        show(t.npc.girlnames, '_npc.girlnames');
        text(' pussy with your hot manjuice in seven consecutive squirts.');
      }
      text(' ');
      if (t.ran === 5) {
        text('You scream out your now muffled arousal while filling ');
        show(t.npc.girlnames, '_npc.girlnames');
        text(' pussy with your oozing jism.');
      }
      text(' ');
      if (t.ran >= 3) {
        html('<br><br><strong>You:</strong> ');
        el('em', {}, () => {
          text(' ');
          if (t.ran2 === 1) {
            text('Oh… Yes… Fuck!');
          }
          text(' ');
          if (t.ran2 === 2) {
            text("Mmh… That's it… OOooow… Good girl… Take my load…");
          }
          text(' ');
          if (t.ran2 === 3) {
            text("Fuuuck YES! Mmmh… That's a good girl…");
          }
          text(' ');
          if (t.ran2 === 4) {
            text('Yeah… Mmh… Good girl…');
          }
          text(' ');
        });
        text('   ');
      }
      html('<br><br>');
      if (s.sexyfeel === 1) {
        text(' ');
        if (t.ran2 === 1) {
          text(
            'Your gladiatrix is noticeably relaxed, obviously still feeling aroused and happy after spending some quality time together with her owner.',
          );
        }
        text(' ');
        if (t.ran2 === 2) {
          text(
            "Your slave seems to have appreciated spending time with you and continues to rub her wet pussy after you've slumped back beside her on the narrow bed bunk.",
          );
        }
        text(' ');
        if (t.ran2 === 3) {
          text(
            'While lying comfortably relaxed beside your slave, you notice how she continues to rub her pussy until her body convulses in a silent orgasm that also leaves her satisfied by this moment.',
          );
        }
        text(' ');
        if (t.ran2 === 4) {
          text(
            "Your slave lies comfortably beside you in silence after you've slumped down on her bunk. Her satisfied expression reveals that she's probably had an orgasm too and that she's enjoyed this moment as much as you have.",
          );
        }
        text(' ');
      } else {
        text(' ');
        if (t.ran2 === 1) {
          text(
            "Your slave turns her back toward you and crawls into a fetal position after you've finished your session. She doesn’t look very comfortable and would probably like to be left alone right now.",
          );
        }
        text(' ');
        if (t.ran2 === 2) {
          text(
            "Your slave doesn’t seem aroused at all and turns her back toward you after you've emptied yourself inside her. She would probably appreciate being left alone right now.",
          );
        }
        text(' ');
        if (t.ran2 === 3) {
          text(
            "You slump down on the bunk, with your slave lying distraught next to you, her eyes tightly shut. There's no doubt that she's feeling both nauseous and abhors what's just taken place inside her chamber.",
          );
        }
        text(' ');
        if (t.ran2 === 4) {
          text(
            "You slump down right next to your slave, who's shivering from disgust and discomfort. It's clear that she's just done this out of duty, and not for her own gratification.",
          );
        }
        text(' ');
        t.npc.masterlove -= 1;
        text(' ');
        t.npc.happiness -= 1;
        text(' ');
      }
      text(' ');
    }
    html("<br><br> Five minutes later, you're fully dressed, ready to leave ");
    show(t.npc.girlnames, '_npc.girlnames');
    text(' chamber. ');
    delete s.facecum;
    text(' ');
    delete s.sexyfeel;
    text(' ');
    delete s.inspectbutt;
    text(' ');
    delete s.arsexround;
    text(' ');
    s.hascummed = true;
    text(' ');
    s.cumbuild = 0;
    text(' ');
  }
}
