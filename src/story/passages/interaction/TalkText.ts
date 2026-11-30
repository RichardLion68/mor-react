// Migrated from Twine passage "TalkText".
import { el, html, include, s, setup, show, t, text } from '../../api';

export const meta = { name: 'TalkText', tags: [] };

export default function p_TalkText() {
  if (s.event5 === true) {
    text('  ');
    s.chance = s.manipulate;
    text(' ');
    if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 4) {
      text(' ');
      s.chance -= s.willpower;
      text(' ');
      s.chance -= 35;
      text(' ');
    }
    text(' ');
    if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 9 && s.willpower <= 19) {
      text(' ');
      s.chance -= 25;
      text(' ');
    }
    text(' ');
    if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) >= 25) {
      text(' ');
      s.chance += 10;
      text(' ');
    }
    text(' ');
    if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) >= 35) {
      text(' ');
      s.chance += 30;
      text(' ');
    }
    text(' ');
    if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) >= 45) {
      text(' ');
      s.chance += 30;
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.event6 === true) {
    text('  ');
    s.chance = s.manipulate;
    text(' ');
    if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 4) {
      text(' ');
      s.chance -= s.willpower;
      text(' ');
      s.chance -= 15;
      text(' ');
    }
    text(' ');
    if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 9 && s.willpower <= 19) {
      text(' ');
      s.chance -= 5;
      text(' ');
    }
    text(' ');
    if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) >= 15) {
      text(' ');
      s.chance += 10;
      text(' ');
    }
    text(' ');
    if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) >= 35) {
      text(' ');
      s.chance += 10;
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.event7 === true) {
    text('  ');
    s.chance = s.mastercharm;
    text(' ');
  }
  text(' ');
  s.chance -= s.skillroll;
  text(' ');
  if (s.willpower >= 40) {
    s.chance -= 5;
  }
  text(' ');
  if (s.willpower >= 80) {
    s.chance -= 8;
  }
  text(' ');
  if (s.masterlove <= 0) {
    s.chance -= 15;
  }
  text(' ');
  if (s.masterlove <= 9) {
    s.chance -= 15;
  }
  text(' ');
  if (s.masterlove <= 24) {
    s.chance -= 5;
  }
  text(' ');
  if (s.scarefactor >= 2) {
    s.chance -= 15;
  }
  text(' ');
  if (s.masterfilth <= 19) {
    s.chance -= 15;
  }
  text(' ');
  if (s.masterlove >= 50) {
    s.chance += 5;
  }
  text(' ');
  if (s.masterlove >= 75) {
    s.chance += 15;
  }
  text(' ');
  if (s.masterlove >= 90) {
    s.chance += 10;
  }
  text(' ');
  if (s.arousal >= 1) {
    s.chance += 25;
  }
  text(' ');
  if (s.arousal >= 2) {
    s.chance += 15;
  }
  text(' ');
  if (s.arousal >= 3) {
    s.chance += 7;
  }
  text(' ');
  if (s.arousal >= 4) {
    s.chance += 5;
  }
  text(' ');
  if (s.credit >= 300) {
    s.chance += 10;
  }
  text(' ');
  if (s.masterstrength >= 65) {
    s.chance += 10;
  }
  text(' ');
  if (s.masterint >= 50) {
    s.chance += 5;
  }
  text(' ');
  if (s.masterage >= 46 && s.age <= 19) {
    s.chance -= 6;
  }
  text(' ');
  if (s.event5 === true) {
    text(' ');
    if (s.saynow === 1) {
      text(' ');
      s.talkround += 1;
      text(' ');
      if (s.action === 0) {
        text('You move your lips right next to ');
        show(s.girlnames, '$girlnames');
        text(' ear and whisper:');
      }
      text(' ');
      if (s.action === 1) {
        text('You interrupt your kissing and decide to whisper a couple of sadistic words into ');
        show(s.girlnames, '$girlnames');
        text(' ear:');
      }
      text(' ');
      if (s.action === 2) {
        text('While moving your tongue over ');
        show(s.girlnames, '$girlnames');
        text(' body, you spice it all up with a couple of extremely degrading words:');
      }
      text(' ');
      if (s.action === 3) {
        text('While molesting ');
        show(s.girlnames, '$girlnames');
        text(' body, you decide to escalate the situation even further by exclaiming some fucked-up words:');
      }
      text(' ');
      if (s.action === 4) {
        text('While gently caressing ');
        show(s.girlname, '$girlname');
        text(", you decide to fill her ear with some dirty words, hoping it'll entice the girl further:");
      }
      text(' ');
      if (s.action === 5) {
        text('While kneading ');
        show(s.girlnames, '$girlnames');
        text(' body, you whisper a couple of nasty words into her ear:');
      }
      text(' ');
      if (s.action === 6) {
        text('With both of your hands on ');
        show(s.girlnames, '$girlnames');
        text(' breasts, you place your head on her shoulder and whisper some dirty words:');
      }
      text(' ');
      if (s.action === 7) {
        text('You wipe some pussy-juice away from your lips and look ');
        show(s.girlname, '$girlname');
        text(' straight in the eyes while saying:');
      }
      text(' ');
      if (s.action === 8) {
        text('While holding your hand over ');
        show(s.girlnames, '$girlnames');
        text(' ');
        show(s.pussypart, '$pussypart');
        text(', you decide to whisper some kinky words into her ear:');
      }
      html('<br><br>');
      if (s.age >= 20) {
        text(' ');
        if (s.descroll3 === 1) {
          html(
            '<strong>You:</strong> <em>' +
              "I fucking love that little cunt of yours. I'm gonna make you scream from pleasure when I hammer it later…</em>",
          );
        }
        text(' ');
        if (s.descroll3 === 2) {
          html(
            '<strong>You:</strong> <em>' +
              "Mmh… I'm gonna kiss your sweet, little lips so softly, when I'm banging your pussy really hard!</em>",
          );
        }
        text(' ');
        if (s.descroll3 === 3) {
          html(
            '<strong>You:</strong> <em>' +
              "I'm gonna fuck you for hours. You're gonna scream for more when I'm done with you! You'll know nothing else than the feeling of a man's cock inside you.</em>",
          );
        }
        text(' ');
        if (s.descroll3 === 4) {
          html(
            '<strong>You:</strong> <em>' +
              "I'm gonna fuck that little cunt of yours, then I'm gonna flip you over and fuck you in the ass. You'll love it, I swear. Every ounce of you will be so horny and beg me to punish you more!</em>",
          );
        }
        text(' ');
        if (s.descroll3 === 5) {
          html(
            '<strong>You:</strong> <em>' +
              "I'm gonna make you scream. Scream from pleasure. That pussy of yours gonna shiver from pain and excitement when I'm done with you.</em>",
          );
        }
        text(' ');
        if (s.descroll3 === 6) {
          html(
            '<strong>You:</strong> <em>' +
              "I'm gonna fuck you so hard! And when I'm done, I'm gonna fill you up with my warm juices. You'll take it in your cunt, if your mouth is not begging for it. Yeah… maybe you want me to squirt my smelly load in your mouth? That'll make you horny? Knowing that the spunk’s goin’ down your throat once we’re finished?</em>",
          );
        }
        text(' ');
        if (s.descroll3 === 7) {
          html(
            '<strong>You:</strong> <em>' +
              "You're so sexy. I'm gonna fuck that cunt of yours all day. I know that your pussy begs for my massive hardon! And I'm gonna drop my load in your stomach when I'm done with you. That's all the food you'll get tonight.</em>",
          );
        }
        text(' ');
        if (s.descroll3 === 8) {
          html(
            '<strong>You:</strong> <em>' +
              "That ass of yours is gonna get rammed so fuckin’ hard. I know it's begging for cock and I'm gonna make sure I’ll fill it up good!</em>",
          );
        }
        text(' ');
        if (s.descroll3 === 9) {
          html(
            '<strong>You:</strong> <em>' +
              "I'm gonna kiss your body and make you so fucking horny! Then I'm gonna fuck you raw. You'd want that, yes? You want me to fuck you all day?</em>",
          );
        }
        text(' ');
        if (s.descroll3 === 10) {
          html('<strong>You:</strong> ');
          el('em', {}, () => {
            text("You make me so fucking horny… I'm gonna ram that body of yours. All ");
            if (s.daycount <= 180) {
              text('day long');
            } else {
              text('night long');
            }
            text(
              '. Maybe you should taste my cock right now? Taste it with your tight, little cunt? Or maybe you want me to shove it down your throat?',
            );
          });
        }
        text(' ');
      } else {
        html(' <strong>You: </strong> ');
        el('em', {}, () => {
          text(' ');
          if (s.descroll3 === 1) {
            text("I know that your young body aches for its master's cock. You want me to fuck you right now? ");
          }
          text(' ');
          if (s.descroll3 === 2) {
            if (s.masterage >= 40) {
              text('You want this old man');
            } else {
              text('You want your master');
            }
            text(
              " to have his way with your young body? I think it wants nothin' else than a massive hardon rammed all the way up its ass!",
            );
          }
          text(' ');
          if (s.descroll3 === 3) {
            text(
              "You're so young and sweet… I'm gonna fuck you and take your innocence. You'll scream out in pain when I ram your little cunt over and over!",
            );
          }
          text(' ');
          if (s.descroll3 === 4) {
            text(
              "You want me to squeeze myself into your tight little butthole? You wanna feel a mature man dump his load in your ass? I can't wait to see my cum streaming down your thighs when I'm done with you.",
            );
          }
          text(' ');
          if (s.descroll3 === 5) {
            text(
              "I think it's time to give this young lady a good lesson with my shaft. I'm gonna fuck you so hard, for so long… Your thoughts will be all about cock for the rest of your life. That's how hard I'm gonna fuck you.",
            );
          }
          text(' ');
          if (s.descroll3 === 6) {
            text(' ');
            if (s.body <= 1 || s.masterage >= 40) {
              text(
                "I can't get my mind off your sweet little body… Mmmh… I just wanna ravage it… Break your innocence and fuck it away… ",
              );
            } else {
              text(
                "I wanna fuck your innocent body in every possible way. Ravage your ass, hammer your pussy, and drop my load over those sweet teenage lips… And you're gonna enjoy it!",
              );
            }
            text(' ');
          }
          text(' ');
          if (s.descroll3 === 7) {
            if (s.body <= 1 || s.masterage >= 40) {
              text(
                "I can't think of anything sexier than that young body of yours gettin' hammered by a mature hardon. Yeah, I'm gonna fuck you… I'm gonna smear that innocent face of yours with my cum!",
              );
            } else {
              text(
                "You know what I'm gonna do when we're done? I'm gonna dump my load all over your sweet little body and smear it into your skin! I'll defile you. You're not gonna be innocent anymore when we're done, I promise you that!",
              );
            }
            text(' ');
          }
          text(' ');
          if (s.descroll3 === 8) {
            if (s.body <= 1 || s.masterage >= 40) {
              text(
                "Are you afraid of me? You don’t want a mature man drilling his cock into your sweet, little body? Well, I'm gonna do that and you'll like it. I promise! You're gonna beg me to fuck you again after we're done!",
              );
            } else {
              text(
                "There's nothing sexier than seeing a young body shiver as a large hardon drills its way into its openings. You're gonna be sore when we're done. I promise you that!",
              );
            }
            text(' ');
          }
          text(' ');
          if (s.descroll3 === 9) {
            if (s.body <= 1 || s.masterage >= 40) {
              text(
                "This old guy here's looking forward to taste that sweet and innocent body of yours. I'm gonna eat you, and you're gonna like it!",
              );
            } else {
              text(
                "You're still young but I'll not show any mercy when I fuck you. You'll scream from pain as I plow you open with my hardon. But you'll like it. ",
              );
              if (s.masterlove <= 59 && setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 36) {
                text("You're gonna learn how to worship my cock!");
              }
            }
            text(' ');
          }
          text(' ');
          if (s.descroll3 === 10) {
            if (s.body <= 1 || s.masterage >= 40) {
              text(
                "You're still so young and innocent, looking at me with those sweet eyes. But I'm gonna show you something every young lady needs to learn. I'm gonna show you the rawness of a man's hardon. I'm gonna drill myself into every tight little hole you have!",
              );
            } else {
              text(
                "I'm gonna pound your teenage pussy for hours. My cum and your sweat will cover your body when we're done. You're gonna lie in a shivering heap of flesh… begging for more cock…",
              );
            }
            text(' ');
          }
          text(' ');
        });
        text(' ');
      }
      html('<br><br>');
    }
    text(' ');
    if (s.saynow === 2) {
      text(' ');
      if (s.willpower <= 0 || setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) >= 40) {
        text(' ');
        if (s.descroll === 1) {
          text('The girl starts to writhe her body suggestively and speaks out:');
        }
        text(' ');
        if (s.descroll === 2) {
          text(
            'The girl stretches her arms upward before moving them down behind her head. She offers herself fully to you, both physically and mentally.',
          );
        }
        text(' ');
        if (s.descroll === 3) {
          text('The girl is either the obedient ');
          if (s.wsex >= 1) {
            text('little wife');
          } else {
            text('slave');
          }
          text(' you think she is, or very interested in doing what you just talked about:');
        }
        text(' ');
        if (s.descroll >= 4) {
          text('The girl answers back, either out of fear, obedience, or arousal, in just the way you want her to:');
        }
        html('<br><br>');
        if (s.masterlove >= 50) {
          s.descroll2 -= 1;
        }
        if (s.masterlove <= 9) {
          s.descroll2 += 2;
        }
        if (s.masterlove <= 19) {
          s.descroll2 += 1;
        }
        el('em', {}, () => {
          text(' ');
          if (s.descroll2 <= 1) {
            text('Yes, ');
            show(s.callname, '$callname');
            text(', that would be really nice!');
          }
          text(' ');
          if (s.descroll2 === 2) {
            text('I’m ready to please you, just show me how you want me!');
          }
          text(' ');
          if (s.descroll2 === 3) {
            text('This little whore of yours is ready to fulfill your darkest desires…. ');
            show(s.callname, '$callname');
            text('…');
          }
          text(' ');
          if (s.descroll2 === 4) {
            if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 29) {
              text('(Sobbing) ');
            }
            text('I… I’m ready to please you, ');
            show(s.callname, '$callname');
            text('…');
          }
          text(' ');
          if (s.descroll2 >= 5) {
            text("I… I don’t own this body… It's yours to fuck… I'm… I'm ready…");
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (
        s.chance <= 0 &&
        s.willpower >= 1 &&
        s.willpower <= 39 &&
        setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39
      ) {
        text(' ');
        delete s.askedsex;
        text(' ');
        t.mani = true;
        text(' ');
        include('Fail');
        html('<br><br>');
        if (s.descroll === 1) {
          show(s.girlname, '$girlname');
          text(
            ' just gives you an awkward stare in return as you’re sounding either pathetic or creepy. You fail to both arouse and subjugate the girl with your words.',
          );
        }
        text(' ');
        if (s.descroll === 2) {
          text(
            'You’re not combining your dominating words with the right type of attitude and fail to affect the girl. She finds you either too creepy or too pathetic to even have the slightest chance of getting aroused or subjugated by your utterance. ',
          );
        }
        text(' ');
        if (s.descroll === 3) {
          text(
            'Your words sound misplaced and fail to affect the girl, other than causing a creepy and awkward moment that doesn’t help your chances in any way. ',
          );
          if (s.masterage >= 46 && s.age <= 19) {
            text(
              "Even you would deem it impossible to get her excited as you give the scene a second thought – an older guy shouldn't address a teenage girl like this. ",
            );
          }
        }
        text(' ');
        if (s.descroll >= 4) {
          text('Your words fail to affect ');
          if (s.age <= 19) {
            text('the teenager');
          } else {
            show(s.girlname, '$girlname');
          }
          text(' in any positive way. She looks at you with frowning eyes and says:');
        }
        html('<br><br>');
        el('b', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (s.masterlove <= 9) {
            text(' ');
            if (s.descroll2 === 1) {
              text(
                '…You’re just making this more awkward. I… I’ll never do that stuff you just suggested. Please respect that.',
              );
            }
            text(' ');
            if (s.descroll2 === 2) {
              text('That sounds disgusting. I’ll never do that with you! Creep.');
            }
            text(' ');
            if (s.descroll2 === 3) {
              text('Eeew… Please, don’t speak to me like that.');
            }
            text(' ');
            if (s.descroll2 === 4) {
              text('You’re appalling! Please, just leave me alone.');
            }
            text(' ');
            if (s.descroll2 === 5) {
              text('I’m not interested, okay! Just leave me alone.');
            }
            text(' ');
          }
          text(' ');
          if (s.masterlove >= 10) {
            text(' ');
            if (s.descroll2 === 1) {
              text('Please, ');
              show(s.callname, '$callname');
              text('… I’m not interested, okay.');
            }
            text(' ');
            if (s.descroll2 === 2) {
              text(
                'I…I don’t know what to say. It… It doesn’t sound healthy doing stuff like that. Please, don’t force me into something…',
              );
            }
            text(' ');
            if (s.descroll2 === 3) {
              text(
                'I… I hope you’ll show me some respect and not let us get into stuff like that right now… I… Shit, this is awkward… (blushing)',
              );
            }
            text(' ');
            if (s.descroll2 === 4) {
              text('I don’t think I… I’m not ready for that right now…');
            }
            text(' ');
            if (s.descroll2 === 5) {
              text('You scare me! Please, stop it! I beg you, don’t speak like that.');
            }
            text(' ');
          }
          text(' ');
        });
        text(' ');
        s.arousal -= 1;
        text(' ');
        s.humiliation += 1;
        text(' ');
        s.masterlove -= 1;
        text(' ');
        s.happiness -= 2;
        text(' ');
        s.scarefactor += 1;
        text(' ');
      }
      text(' ');
      if (s.chance <= 0 && s.willpower >= 40 && setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39) {
        text(' ');
        delete s.askedsex;
        text(' ');
        t.mani = true;
        text(' ');
        include('Fail');
        html('<br><br>');
        if (s.descroll === 1) {
          text('Your words appall ');
          show(s.girlname, '$girlname');
          text(', causing her to pull back a few feet from you. The girl shakes her head and says out loud:');
        }
        text(' ');
        if (s.descroll === 2) {
          show(s.girlname, '$girlname');
          text(
            ' shakes her head and laughs. Your words sound really off, and you notice how they fail to have their desired effect.',
          );
        }
        text(' ');
        if (s.descroll === 3) {
          text('You fail to affect ');
          show(s.girlname, '$girlname');
          text('. She looks at you with resentment and disgust, instead of the submissive arousal you hoped for.');
        }
        text(' ');
        if (s.descroll >= 4) {
          text(
            'You fail to affect the girl, who laughs at your pathetic words instead of getting aroused or submissive.',
          );
        }
        html('<br><br>');
        el('b', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (s.masterlove <= 9) {
            text(' ');
            if (s.descroll2 === 1) {
              text(
                "You’re just an asshole who can’t get laid. That shit won’t work on me, so just shut up and… go play cards at Furry's or something!",
              );
            }
            text(' ');
            if (s.descroll2 === 2) {
              text('(Laughter) Let me guess, you have trouble getting laid?');
            }
            text(' ');
            if (s.descroll2 === 3) {
              text('You’re a genuine, fucking loser! ');
              if (s.masterage >= 46) {
                text('Too old');
              } else {
                text('Too ugly');
              }
              text(' to get laid and too creepy to get any woman’s real attention!');
            }
            text(' ');
            if (s.descroll2 === 4) {
              text('Don’t fucking push it! And don’t you dare try anything like that on me, asshole!');
            }
            text(' ');
            if (s.descroll2 === 5) {
              text('You’re really dumb. You think that shit’s gonna work on me?');
            }
            text(' ');
          }
          text(' ');
          if (s.masterlove >= 10) {
            text(' ');
            if (s.descroll2 === 1) {
              text('Hey, don’t push it too far… That just sounded weird!');
            }
            text(' ');
            if (s.descroll2 === 2) {
              text('(Silence) I… don’t know what to say. You’re really odd! (Cocky smile)');
            }
            text(' ');
            if (s.descroll2 === 3) {
              text(
                'Woho! I’m not some whore you can just throw around like that! I’m just an unlucky girl who got caught on the wrong side of things!',
              );
            }
            text(' ');
            if (s.descroll2 === 4) {
              text(
                'Please… that didn’t sound particularly interesting… You have to do better if you’re gonna get laid with a girl one day.',
              );
            }
            text(' ');
            if (s.descroll2 === 5) {
              text('Stop rushing it. You’re not gonna get laid if you speak to a woman like that…');
            }
            text(' ');
          }
          text(' ');
        });
        text(' ');
        s.arousal -= 2;
        text(' ');
        s.humiliation += 1;
        text(' ');
        s.masterlove -= 2;
        text(' ');
        s.happiness -= 1;
        text(' ');
        s.scarefactor += 1;
        text(' ');
        if (s.arousal <= -2 && setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 19 && s.masterlove <= 59) {
          s.scarefactor += 1;
        }
        text(' ');
      }
      text(' ');
      if (s.chance >= 1 && s.willpower >= 1 && setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39) {
        text(' ');
        delete s.askedsex;
        text(' ');
        t.mani = true;
        text(' ');
        include('Success');
        html('<br><br>');
        if (s.descroll === 1) {
          text('Your words succeed in arousing the girl, who enters a submissive state when she says:');
        }
        text(' ');
        if (s.descroll === 2) {
          text('Your words hit on just the right spot and succeed in arousing the girl. ');
        }
        text(' ');
        if (s.descroll === 3) {
          text('Your words succeed in arousing and subjugating ');
          show(s.girlname, '$girlname');
          text(', as they run through the girl like a delicate breeze. Her voice sounds submissive when she responds:');
        }
        text(' ');
        if (s.descroll >= 4) {
          text('The girl is in on the roleplay and replies back:');
        }
        html('<br><br>');
        if (s.masterlove <= 9 || s.scarefactor >= 2) {
          text(' ');
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (s.descroll2 === 1) {
              text("Mmh… I understand that you really want to punish me… Maybe that's what I deserve?");
            }
            text(' ');
            if (s.descroll2 === 2) {
              text(
                'That doesn’t sound too bad when you say it… But you have to get your manners straight in the future, okay?',
              );
            }
            text(' ');
            if (s.descroll2 === 3) {
              text(
                'Now, I’d probably not think too bad about getting all that, as long as you keep away from actually hurting me!',
              );
            }
            text(' ');
            if (s.descroll2 === 4) {
              text('If you’d watch your manners in the future, all that could come true… ');
              show(s.callname, '$callname');
              text('!');
            }
            text(' ');
            if (s.descroll2 === 5) {
              text("It tingles inside me when you talk like that… but I'm still mad at you…");
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
        if (s.masterlove >= 10 && s.scarefactor <= 1) {
          text(' ');
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (s.descroll2 === 1) {
              text('I’d really appreciate all that… If you could… ravage me like a wild bull… Mmh… Yeah.');
            }
            text(' ');
            if (s.descroll2 === 2) {
              text('Mmh… I’d not mind it… If you’re careful! ');
              if (s.age <= 19) {
                text("As you said… I'm very young… very tight…");
              }
            }
            text(' ');
            if (s.descroll2 === 3) {
              text('You must be careful with me, ');
              show(s.callname, '$callname');
              text(", if you're gonna do that. I’m just a ");
              if (s.age <= 19) {
                text('young');
              } else {
                text('simple');
              }
              text(' girl and my body can’t stand too much hammering… But I’d really like to try it sometime… ');
            }
            text(' ');
            if (s.descroll2 === 4) {
              text(
                "You’d really do that to me? (Suggestive smile). Well, if you're careful, maybe I could… offer myself to you… ",
              );
            }
            text(' ');
            if (s.descroll2 === 5) {
              text('Mmh… this body would really appreciate if someone ravaged it. Perhaps a strong and brawny man!');
            }
            text(' ');
          });
          html('<br><br>');
          el('b', {}, () => {
            el('em', {}, () => {
              html('Special bonus activated!<br><br>');
              show(s.girlname, '$girlname');
              text(' is considerably easier to persuade into having sex for the rest of the day!');
            });
          });
          text(' ');
          s.specialsex = true;
          text(' ');
        }
        text(' ');
        if (s.arousal < t.sedarousalcap) {
          s.arousal += 2;
        }
        text(' ');
        s.humiliation += 1;
        text(' ');
        if (s.likesadist <= 29) {
          s.likesadist += 1;
        }
        text(' ');
      }
      text(' ');
      s.event5 = false;
      text('  ');
    }
    text('  ');
  }
  text(' ');
  if (s.event6 === true) {
    text(' ');
    if (s.saynow === 1) {
      text(' ');
      s.talkround += 1;
      text(' ');
      if (s.action === 0) {
        text('You place yourself next to ');
        show(s.girlname, '$girlname');
        text(' and say:');
      }
      text(' ');
      if (s.action === 1) {
        text('You interrupt your kissing and whisper some dirty words into ');
        show(s.girlnames, '$girlnames');
        text(' ear:');
      }
      text(' ');
      if (s.action === 2) {
        text('You decide to speak some dirty words to ');
        show(s.girlname, '$girlname');
        text(', while still moving your tongue over her body:');
      }
      text(' ');
      if (s.action === 3) {
        text('While molesting ');
        show(s.girlnames, '$girlnames');
        text(' body, you decide to instigate the situation even further by adding:');
      }
      text(' ');
      if (s.action === 4) {
        text('While gently caressing ');
        show(s.girlname, '$girlname');
        text(', you decide to fill her ear with some dirty words:');
      }
      text(' ');
      if (s.action === 5) {
        text('You whisper some nasty words into ');
        show(s.girlnames, '$girlnames');
        text(' ear, while still kneading her body:');
      }
      text(' ');
      if (s.action === 6) {
        text('With both of your hands on ');
        show(s.girlnames, '$girlnames');
        text(' ');
        show(s.boobparts, '$boobparts');
        text(', you speak out with in a dirty tone:');
      }
      text(' ');
      if (s.action === 7) {
        text('You wipe some pussy juice away from your lips and say:');
      }
      text(' ');
      if (s.action === 8) {
        text('While holding your hand over ');
        show(s.girlnames, '$girlnames');
        text(' ');
        show(s.pussypart, '$pussypart');
        text(', you speak out with a dirty tongue:');
      }
      html('<br><br><b>You:</b> ');
      el('em', {}, () => {
        text(' ');
        if (s.age >= 20) {
          text(' ');
          if (s.descroll3 === 1) {
            text(
              'You ever fantasize about my cock? About having my cock inside your pussy? You’d like that? You’d like me to fuck you?',
            );
          }
          text(' ');
          if (s.descroll3 === 2) {
            text('Hey, do you ever fantasize about sex? You like it when a man fucks you in your sleep?');
          }
          text(' ');
          if (s.descroll3 === 3) {
            text(
              'You like the feeling of a man inside you? You like the smell of his sweat as he’s pounding your pussy?',
            );
          }
          text(' ');
          if (s.descroll3 === 4) {
            text(
              'What type of sex do you like? You like when someone hammers your ass? Or do you like to get your pussy fucked by a dildo?',
            );
            s.askedsex = true;
            text(' ');
          }
          text(' ');
          if (s.descroll3 === 5) {
            text(
              'You know what I wanna do? I’d like to have some hot and steaming sex with you… I promise, I’ll devote myself to your pleasure. Entirely!',
            );
          }
          text(' ');
          if (s.descroll3 === 6) {
            text(
              'After we’re done with this cuddling, I’m gonna fuck you really good. You want that? You want to have me inside you?',
            );
          }
          text(' ');
          if (s.descroll3 === 7) {
            text(
              'You’re gorgeous! Too gorgeous! I can’t stand this, I wanna have sex with you right now! Sweaty and pleasurable sex… That goes on for hours… You want to take my big cock? ',
            );
          }
          text(' ');
          if (s.descroll3 === 8) {
            text(
              "I’m so horny right now! And you know, it’s actually you that's making me excited! I’d like to pull out my hardon and just… fuck the shit out of you! ",
            );
          }
          text(' ');
          if (s.descroll3 === 9) {
            text('Hey… You want to feel a man inside you? A warm, throbbing cock?');
          }
          text(' ');
          if (s.descroll3 === 10) {
            text(
              "How about I push my cock deep inside your pussy? You'd like that? Or you'd like me to do something else? Ravage your cute ass? ",
            );
            s.askedsex = true;
            text(' ');
          }
          text(' ');
        } else {
          text(' ');
          if (s.descroll3 === 1) {
            text(
              "You know how sexy you are? Walking around with that teenage body, like you're some goddess? You know how much I fantasize about fucking you?",
            );
          }
          text(' ');
          if (s.descroll3 === 2) {
            text(
              "I'm so lucky to have you. A sweet teenager, with a perfect body that every man dreams about. I could fuck you all day. Push myself deep inside your cunt. Just say the word.",
            );
          }
          text(' ');
          if (s.descroll3 === 3) {
            text("I'm so lucky. Lying here with my teenage ");
            if (s.wsex >= 1) {
              text('wife');
            } else {
              text('sex slave');
            }
            text(". Who wouldn't want that? You know… I could just fuck you all day… You'd like that?");
          }
          text(' ');
          if (s.descroll3 === 4) {
            text("You're my young, little ");
            if (s.wsex >= 1) {
              text('wifey');
            } else {
              text('slave');
            }
            text(
              ". I'm so fortunate. I'd like to pound your pussy all day. Do you like that? Or maybe you want me to fuck you in the ass? ",
            );
            s.askedsex = true;
            text(' ');
          }
          text(' ');
          if (s.descroll3 === 5) {
            text("I know you want my cock inside that young body of yours. Just call out and I'll fuck you all day!");
          }
          text(' ');
          if (s.descroll3 === 6) {
            text(' ');
            if (s.body <= 1 && s.masterage >= 40) {
              text(
                "You're so young and brittle… And I'm such an old guy… But the thought on the two of us fucking all day… My hardon churning into your tight little pussy… Your sweet lips begging me to fuck away your innocence. I think you'd appreciate that.",
              );
            } else {
              text(
                "How about I plow myself deep into your tight teenage body? You'd like that? Getting' rammed by my hardon?",
              );
            }
            text(' ');
          }
          text(' ');
          if (s.descroll3 === 7) {
            text(
              'Right now, I want you on your knees, blowing my cock. I want to feel your teenage lips drifting up and down my shaft…',
            );
          }
          text(' ');
          if (s.descroll3 === 8) {
            if (s.body <= 1 && s.masterage >= 40) {
              text(
                "There's nothing sexier than an old guy making a young girl have an orgasm. What do you say? You want me to make you scream? ",
              );
            } else {
              text(
                "I'm gonna teach your sweet little body so much… Perhaps you don’t know it, but you're created to please a man. The two moons have sent you to me.",
              );
            }
            text(' ');
          }
          text(' ');
          if (s.descroll3 === 9) {
            if (s.body <= 1 && s.masterage >= 40) {
              text(
                "I know I'm old enough to be your father… But this guy's aching for some young cunt wrapped around his cock. You'd like that? ",
              );
            } else {
              text(
                'I think that young body of yours aches for cock. You want me deep inside you? You want me to make you scream from pleasure? ',
              );
            }
            text(' ');
          }
          text(' ');
          if (s.descroll3 === 10) {
            if (s.masterage >= 40) {
              text(
                "I know I'm an old coot, and you're just a teenager, but my cock turns rock-hard by just looking at you. I wanna feel that tight pussy of yours wrapping itself around my shaft. Or maybe you want me to try your tight ass instead? What kind of sex are you up for?",
              );
            } else {
              text("You're really special. My young beautiful teenage ");
              if (s.wsex >= 1) {
                text('wife');
              } else {
                text('slave');
              }
              text(
                '. Wow… Just saying all those words turns me on. You want me to plow my cock inside your pussy? Or maybe your tight teeny ass? ',
              );
            }
            s.askedsex = true;
            text('  ');
          }
          text(' ');
        }
        text(' ');
      });
      html('<br><br>');
    }
    text(' ');
    if (s.saynow === 2) {
      text(' ');
      if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) >= 40) {
        text(' ');
        if (s.descroll === 1) {
          text('The girl turns overly aroused in an instant and beckons you to do what you just said.');
        }
        text(' ');
        if (s.descroll === 2) {
          text('The girl looks at you submissively and says:');
        }
        text(' ');
        if (s.descroll === 3) {
          text('Your words send a shiver of arousal straight through the girl, who responds in a submissive voice:');
        }
        text(' ');
        if (s.descroll >= 4) {
          text(
            "Your words are just what the submissive girl wants to hear, and she's very eager to take this to the next level.",
          );
        }
        html('<br><br>');
        el('b', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (s.descroll2 === 1) {
            text('Just say the word, ');
            show(s.callname, '$callname');
            text(', and I’ll open my body for you!');
          }
          text(' ');
          if (s.descroll2 === 2) {
            text('I’m your little pussycat, ready to please you in whatever way you desire!');
          }
          text(' ');
          if (s.descroll2 === 3) {
            text('My body is aching for cock! Yes, I want you inside me, now! ');
            if (s.body <= 2) {
              text('I know you got a special taste for young girls like me…');
            }
          }
          text(' ');
          if (s.descroll2 === 4) {
            text('Oh… Yes, please, fuck me hard, ');
            show(s.callname, '$callname');
            text('! I want you inside me! ');
            if (s.body <= 2) {
              text('I do want you to teach my young body how a real man feels…');
            }
          }
          text(' ');
          if (s.descroll2 === 5) {
            text('Oh yes! I want you inside me! Please, punish me with your cock, ');
            show(s.callname, '$callname');
            text('!');
          }
          text(' ');
        });
        text(' ');
        delete s.askedsex;
        text(' ');
        if (s.arousal < t.sedarousalcap) {
          s.arousal += 3;
        }
        text(' ');
        s.humiliation += 1;
        text(' ');
        if (s.happiness <= 69) {
          s.happiness += 1;
        }
        text(' ');
      }
      text(' ');
      if (s.chance <= 0 && s.willpower <= 0 && setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39) {
        text(' ');
        delete s.askedsex;
        text(' ');
        t.mani = true;
        text(' ');
        include('Fail');
        html('<br><br>');
        if (s.descroll === 1) {
          text('Your words fail to arouse ');
          show(s.girlname, '$girlname');
          text(
            ', instead filling her face with repulsion and fear. Despite this, the girl responds with an obedient and submissive voice:',
          );
        }
        text(' ');
        if (s.descroll === 2) {
          text(
            "There's no genuine arousal in the girl's voice as she responds to your words, but she's too obedient to say something that would upset you.",
          );
        }
        text(' ');
        if (s.descroll === 3) {
          text("The girl's words don't seem to synchronize with the disgust in her face.");
        }
        text(' ');
        if (s.descroll >= 4) {
          show(s.girlnames, '$girlnames');
          text(' entire body expresses an aversion toward the suggestion you just said. However, your ');
          if (s.wsex >= 1) {
            text('wife');
          } else {
            text('slave');
          }
          text(' responds in an obedient and submissive voice:');
        }
        html('<br><br>');
        el('b', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (s.masterlove <= 9 || s.scarefactor >= 2) {
            text(' ');
            if (s.descroll2 === 1) {
              text('(Sobbing) My… body… My body belongs to you, ');
              show(s.callname, '$callname');
              text('. ');
            }
            text(' ');
            if (s.descroll2 === 2) {
              text('(Sobbing) I’m always… ready to serve you, ');
              show(s.callname, '$callname');
              text('. ');
            }
            text(' ');
            if (s.descroll2 === 3) {
              text('Your little slave…  your ');
              if (s.wsex >= 1) {
                text('wife');
              } else {
                text('slave');
              }
              text(' is ready to do her duties if that is what you wish. In any way imaginable. ');
            }
            text(' ');
            if (s.descroll2 === 4) {
              text('I’m ready to be your little fuck-toy, ');
              show(s.callname, '$callname');
              text('. Just command me… I like everything you do to me.');
            }
            text(' ');
            if (s.descroll2 === 5) {
              if (s.naked === false) {
                text('Just say the word, ');
                show(s.callname, '$callname');
                text(', and I’ll get ready for you');
              } else {
                text('I’m ready to fulfill your desires, ');
                show(s.callname, '$callname');
              }
              text('.');
            }
            text(' ');
          }
          text(' ');
          if (s.masterlove >= 10 && s.scarefactor <= 1) {
            text(' ');
            if (s.descroll2 === 1) {
              text('I’m always ready to serve my wonderful master… Tell me how you want me!');
            }
            text(' ');
            if (s.descroll2 === 2) {
              text('I don’t own this body… This body belongs to you, ');
              show(s.callname, '$callname');
              text(". It's your fuck-toy.");
            }
            text(' ');
            if (s.descroll2 === 3) {
              text('I am always at your service, ');
              show(s.callname, '$callname');
              text('.');
            }
            text(' ');
            if (s.descroll2 === 4) {
              text('But ');
              show(s.callname, '$callname');
              text(', you don’t have to ask me. I don’t own this body…');
            }
            text(' ');
            if (s.descroll2 === 5) {
              text('This body belongs to you, ');
              show(s.callname, '$callname');
              text('. I’ll do as you command me.');
              s.willpower -= 1;
            }
            text(' ');
          }
          text(' ');
        });
        text(' ');
        s.arousal -= 1;
        text(' ');
        s.humiliation += 1;
        text(' ');
      }
      text(' ');
      if (s.chance <= 0 && s.willpower >= 1 && setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39) {
        text(' ');
        delete s.askedsex;
        text(' ');
        t.mani = true;
        text(' ');
        include('Fail');
        html('<br><br>');
        if (s.descroll === 1) {
          text("Your words don’t have their desired effect, judging from the girl's uneasiness and awkward silence.");
        }
        text(' ');
        if (s.descroll === 2) {
          text(
            " You're unsuccessful in affecting the girl, who turns uneasy and remains silent. Your words probably had the opposite effect of what you wanted, significantly decreasing ",
          );
          show(s.girlnames, '$girlnames');
          text(' arousal and turning your ');
          if (s.arousal <= 0) {
            text('already awkward moment into something even more unfavorable. ');
          } else {
            text('heated moment into an unwanted reversal');
          }
          text('. ');
        }
        text(' ');
        if (s.descroll === 3) {
          text('The girl is not pleased with your daring words and responds with obvious disgust:');
        }
        text(' ');
        if (s.descroll >= 4) {
          text('Your lewdness only succeeds in abhorring the girl and she shows it by saying: ');
        }
        html('<br><br>');
        if (s.descroll >= 3) {
          text(' ');
          if (s.willpower >= 60) {
            s.descroll2 -= 1;
          }
          text(' ');
          if (s.willpower >= 40) {
            s.descroll2 -= 1;
          }
          text(' ');
          if (s.willpower <= 39) {
            s.descroll2 += 1;
          }
          text(' ');
          if (s.willpower <= 19) {
            s.descroll2 += 1;
          }
          text(' ');
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (s.masterlove <= 9 || s.scarefactor >= 2) {
              text(' ');
              if (s.descroll2 <= 1) {
                text('You fucking creep! Just get out of my face and leave me alone!');
              }
              text(' ');
              if (s.descroll2 === 2) {
                text(
                  "You’re disgusting and I’ll never go to bed with you, asshole! You've already treated me so badly, and now this?",
                );
              }
              text(' ');
              if (s.descroll2 === 3) {
                text('You think that’s gonna make me like you more? After what you’ve done? Leave me alone, please!');
              }
              text(' ');
              if (s.descroll2 === 4) {
                text('Your tact is completely off. You have to improve your manners. You sound like an asshole.');
              }
              text(' ');
              if (s.descroll2 >= 5) {
                text('You’ve been really mean to me, and this will not increase my liking of you. Not at all!');
              }
              text(' ');
            }
            text(' ');
            if (s.masterlove >= 10 && s.scarefactor <= 1) {
              text(' ');
              if (s.descroll2 <= 1) {
                text('That just sounded weird… Please, no, I’m not interested!');
              }
              text(' ');
              if (s.descroll2 === 2) {
                text('No fucking way, I don’t like it when you speak to me like that. Please respect that!');
              }
              text(' ');
              if (s.descroll2 === 3) {
                text('Ehm, no, I’m not really up for that right now! I don’t like your tone.');
              }
              text(' ');
              if (s.descroll2 === 4) {
                text(
                  'Are you serious? That was just… weird. Please, no, I’m not interested. I hope you can respect that.',
                );
              }
              text(' ');
              if (s.descroll2 >= 5) {
                text("No, please, I don’t… I don’t feel comfortable when you say that… You're scaring me…");
              }
              text(' ');
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
        s.arousal -= 2;
        text(' ');
        s.humiliation += 1;
        text(' ');
        s.masterlove -= 2;
        text(' ');
        s.happiness -= 1;
        text(' ');
        s.scarefactor += 1;
        text(' ');
      }
      text(' ');
      if (s.chance >= 1 && setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39) {
        text(' ');
        t.mani = true;
        text(' ');
        include('Success');
        html('<br><br>');
        if (s.descroll === 1) {
          show(s.girlname, '$girlname');
          text(
            " blushes, but you notice that it's not just from awkwardness. The girl's response reveals that your words succeeded in turning her on: ",
          );
        }
        text(' ');
        if (s.descroll === 2) {
          text('You succeed in gaining the ');
          if (s.body <= 1) {
            text('young');
          }
          text(' girl’s attention, ');
          if (s.masterage >= 46) {
            text('despite your difference in age');
          } else {
            text('despite the straight, personal question');
          }
          text('. She answers back:');
        }
        text(' ');
        if (s.descroll === 3) {
          text(
            ' You succeed in arousing the girl by a small degree. Your words hit on just the right spot and raise her interest in taking this one step further. ',
          );
        }
        text(' ');
        if (s.descroll >= 4) {
          text(
            " Your words succeed in gaining the girl's attention. A shiver of arousal runs through her body, and the response holds very little rejection: ",
          );
        }
        html('<br><br>');
        if (s.askedsex !== true) {
          text(' ');
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (s.descroll2 === 1) {
              text('Mmmmh… You know how to command a girl, do you?');
            }
            text(' ');
            if (s.descroll2 === 2) {
              text('Hehe, you’re rude (Smiling)! I might like that though…');
            }
            text(' ');
            if (s.descroll2 === 3) {
              text('I like it when a man talks to me in that way. But he should know his limits…');
            }
            text(' ');
            if (s.descroll2 === 4) {
              text('Mmh… You sound really powerful when you speak like that…');
            }
            text(' ');
            if (s.descroll2 === 5) {
              text("Stop it, you're making me wet… (Smiling)");
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
        if (s.askedsex === true) {
          text(' ');
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (s.likeanal <= 30 && s.likepussy <= 30 && s.likeoral <= 30) {
              text(
                ' I don’t know what I like or dislike… It’s hard really… Maybe I need to try everything out before I decide. ',
              );
            }
            text(' ');
            if (s.likeanal >= 31 && s.likeanal >= s.likeoral && s.likeanal >= s.likepussy) {
              text(' ');
              if (s.descroll2 <= 2) {
                text('Wow… hehe, I… Mmm… It’s a bit awkward but… I like it when a guy takes my ass. ');
              }
              text(' ');
              if (s.descroll2 === 3) {
                text(
                  '(Blushing) This is awkward… Hmm… I… I really like it when someone gives me a long, caring ass-fuck…',
                );
              }
              text(' ');
              if (s.descroll2 >= 4) {
                text(
                  ' (Blushing) I think… Well, ehm, this is embarrassing… Okay, I like it anally… Yeah, it’s better than everything else…',
                );
              }
              text(' ');
              t.noshow = true;
              text(' ');
            }
            text(' ');
            if (s.likeoral >= 31 && s.likeoral >= s.likeanal && s.likeoral >= s.likepussy && t.noshow !== true) {
              text(' ');
              if (s.descroll2 <= 2) {
                text(
                  'I prefer to blow cock and touch myself while doing it. Less invasive, more control… (awkward laughter).',
                );
              }
              text(' ');
              if (s.descroll2 === 3) {
                text('I really like to be in control so… I prefer to blow a man, and just touch myself.');
              }
              text(' ');
              if (s.descroll2 >= 4) {
                text(
                  "Having a man’s cock in my mouth feels so good… Hehe, this was awkward, but yeah, that's my favorite!",
                );
              }
              text(' ');
              t.noshow = true;
              text(' ');
            }
            text(' ');
            if (s.likepussy >= 31 && s.likepussy >= s.likeoral && s.likepussy >= s.likeanal && t.noshow !== true) {
              text(' ');
              if (s.descroll2 <= 2) {
                text(
                  'I like it the old-fashion standard way. Ordinary sex… I love doggy style, as long as it’s in my pussy.',
                );
              }
              text(' ');
              if (s.descroll2 === 3) {
                text('I get turned on by having a man inside my pussy… Yeah, that’s the best way o’ doing it.');
              }
              text(' ');
              if (s.descroll2 >= 4) {
                text('I like it when someone fucks my pussy. That turns me on the most actually! Normal sex. ');
                if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) >= 30) {
                  text('But with a kinky twist, of course… (Smiling)');
                }
              }
              text(' ');
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
        delete s.askedsex;
        text(' ');
        if (s.arousal < t.sedarousalcap) {
          s.arousal += 2;
        }
        text(' ');
        s.humiliation += 1;
        text(' ');
        if (s.likesadist <= 29 || s.skillroll <= 3) {
          s.likesadist += 1;
        }
        text(' ');
      }
      text(' ');
      s.event6 = false;
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.event7 === true) {
    text(' ');
    if (s.saynow === 1) {
      text(' ');
      s.talkround += 1;
      text(' ');
      if (s.action === 0) {
        text('You look ');
        show(s.girlname, '$girlname');
        text(' straight in the eyes and use your most timid voice:');
      }
      text(' ');
      if (s.action === 1) {
        text('You stop kissing ');
        show(s.girlname, '$girlname');
        text(', look her straight in the eyes, and say:');
      }
      text(' ');
      if (s.action === 2) {
        text('You stop kissing ');
        show(s.girlnames, '$girlnames');
        text(' body and crawl upward so you’re face to face with the girl:');
      }
      text(' ');
      if (s.action === 3) {
        text('You stop ravaging ');
        show(s.girlnames, '$girlnames');
        text(' body for a moment and speak out in a way that conflicts with your current abusive endeavors:');
      }
      text(' ');
      if (s.action === 4) {
        text('You utter a couple of loving words while holding ');
        show(s.girlnames, '$girlnames');
        text(' body in your arms:');
      }
      text(' ');
      if (s.action === 5) {
        text('You decide to increase the pleasantness by saying a couple of loving words while kneading ');
        show(s.girlnames, '$girlnames');
        text(' body:');
      }
      text(' ');
      if (s.action === 6) {
        text('With both of your hands on ');
        show(s.girlnames, '$girlnames');
        text(' ');
        show(s.boobparts, '$boobparts');
        text(', you decide to please her with some kind words:');
      }
      text(' ');
      if (s.action === 7) {
        text('You wipe some pussy-juice away from your lips and say:');
      }
      text(' ');
      if (s.action === 8) {
        text('While holding your hand over ');
        show(s.girlnames, '$girlnames');
        text(' ');
        show(s.pussypart, '$pussypart');
        text(', you speak out in an affectionate tone:');
      }
      html('<br><br><b>You:</b> ');
      el('em', {}, () => {
        text(' ');
        if (s.age >= 20) {
          text(' ');
          if (s.descroll3 === 1) {
            text('Mm… you’re so warm and smell so nice… ');
            if (s.action === 8) {
              text('I really love your little snatch!');
            }
            text(' I could do this all day…');
          }
          text(' ');
          if (s.descroll3 === 2) {
            if (s.action === 7) {
              text(
                "I could just be down here all day, licking your pussy. It tastes so good. I'm so lucky to have you.",
              );
            } else {
              text('Hey, should we just stay here and cuddle all day? You’re so nice to be with.');
            }
          }
          text(' ');
          if (s.descroll3 === 3) {
            text('Your ');
            if (s.action !== 7) {
              text('hair smells fantastic! A perfect blossoming frame around those deep eyes of yours… ');
            } else {
              text('pussy tastes fantastic! I could eat it all day! Mmmh… The smell of you turns me on!');
            }
            text(' ');
          }
          text(' ');
          if (s.descroll3 === 4) {
            text('Girl… I could just lay here all day, and ');
            if (s.action !== 7) {
              text('cuddle with you.');
            } else {
              text("lick your beautiful pussy! It's so perfect… Mmh…");
            }
            text(' I’m so happy to have you in my household. ');
          }
          text(' ');
          if (s.descroll3 === 5) {
            text('You’re such a fine woman, and I’m really lucky to have you.');
          }
          text(' ');
          if (s.descroll3 === 6) {
            text('Mmh… This is so nice, I really like spending time with you!');
          }
          text(' ');
          if (s.descroll3 === 7) {
            text('You’re so fantastic. You smell wonderful! Mmmh… I could just cuddle all day!');
          }
          text(' ');
          if (s.descroll3 === 8) {
            text('Your eyes are… mesmerizing… I could just ');
            if (s.action !== 7) {
              text('sit here all day');
            } else {
              text('be here between your legs all day');
            }
            text(' and look at you');
            if (s.action === 7) {
              text(' while eating your pussy');
            }
            text(". Wow! A man's dream comin' true.");
          }
          text(' ');
          if (s.descroll3 === 9) {
            text('Mm… I feel like doing nothing more today, just stay here with you and cuddle… You’re so cozy…');
          }
          text(' ');
          if (s.descroll3 === 10) {
            text('I really love you, you’re such a beautiful girl… I’m really lucky to have you as mine!');
          }
          text(' ');
        } else {
          text(' ');
          if (s.descroll3 === 1) {
            if (s.action === 7) {
              text("There's nothing better than licking teenage pussy. You taste so wonderful. I love you!");
            } else {
              text("I really love everything about you… Your smell, your taste… Your looks… Wow, I'm ");
              if (s.masterage >= 40) {
                text('a lucky old coot');
              } else {
                text('a lucky guy');
              }
              text('!');
            }
          }
          text(' ');
          if (s.descroll3 === 2) {
            text(' ');
            if (s.action === 7) {
              text("Mmmh… You're so delicious. I can taste your innocence. I fucking love you! Remember that!");
            } else {
              text("There's nothing better than being here with you. I'm so lucky! ");
              if (s.action === 3) {
                text(
                  "I hope you don’t mind when I take advantage of you like this. But there's nothing better than ravaging a young body. Yeah…",
                );
              }
            }
            text(' ');
          }
          text(' ');
          if (s.descroll3 === 3) {
            if (s.action === 7) {
              text("Teenage pussy… Mmh... I'm in heaven. You taste so sweet… So delicious…");
            } else {
              text("Having you here with me… Mmh… I'm a lucky guy!");
            }
            text(' ');
          }
          text(' ');
          if (s.descroll3 === 4) {
            if (s.action === 7) {
              if (s.arousal >= 1) {
                text('I can taste your wetness! You like having my tongue down between your legs?');
              } else {
                text("I'm gonna make you wet. I promise. And you taste so fucking good. I love you!");
              }
            } else {
              text("I love spending time with you. You make me feel younger. You're such an inspiration.");
            }
            text(' ');
          }
          text(' ');
          if (s.descroll3 === 5) {
            show(s.girlname, '$girlname');
            text(", I really, really love you. You're the best… the best partner I've ever been with…");
          }
          text(' ');
          if (s.descroll3 === 6) {
            text(' ');
            if (s.body <= 1 && s.masterage >= 40) {
              if (s.action === 7) {
                text(
                  "Young, teenage pussy… This is an old guy's heaven! Tasting his girl's youth like this… I love you!",
                );
              } else {
                text(
                  "I love being with you. I hope you don’t mind that I'm so much older. I could be a father figure as well as a sexual partner.",
                );
              }
            } else {
              text("I'm lucky to have you. A young and beautiful girl… You add such opulence to my household.");
            }
            text(' ');
          }
          text(' ');
          if (s.descroll3 === 7) {
            if (s.body <= 1 && s.masterage >= 40) {
              if (s.action === 7) {
                text(
                  "I love the taste of your little pussy. I hope you don’t mind having an old guy like me licking you down there. But you taste so fucking sweet. You're wonderful.",
                );
              } else {
                text(
                  'I love spending time with you. Our age difference only empowers me. You make me feel younger. And your body… Wow, it inspires me to train, become stronger…',
                );
              }
              text(' ');
            } else {
              text("You’re the best girl I've ever been with. So sweet… So young… I'm a lucky guy!");
            }
            text(' ');
          }
          text(' ');
          if (s.descroll3 === 8) {
            if (s.masterage >= 40) {
              text(
                "I'm an old guy and you're just a teenager but… but that doesn’t stop us from having this wonderful moment together. That doesn’t stop me from admiring your innocence and beauty… That's something I do every day.",
              );
            } else {
              text(
                "You're really beautiful… So fantastic. I really love younger girls… They're so fresh and innocent.",
              );
            }
            text(' ');
          }
          text(' ');
          if (s.descroll3 === 9) {
            if (s.masterage >= 40) {
              if (s.action === 7) {
                text(
                  "This is an old guy's dream. Licking teenage pussy. And you taste so fucking wonderful! I love everything about you!",
                );
              } else {
                text(
                  "This is a dream coming true. I've lived many years but never thought I'd be sitting here with Ikaanos' most beautiful teenage girl.",
                );
              }
              text(' ');
            } else {
              text(
                'What is it about young girls and their enchanting beauty? You could have me wrapped around your little finger if you played your cards right…',
              );
            }
            text(' ');
          }
          text(' ');
          if (s.descroll3 === 10) {
            if (s.body <= 1 && s.masterage >= 40) {
              text('I love spending time with young girls like you. It makes me feel younger myself.');
            } else {
              text("Wow, I can barely look at you. Your innocence… Your youthful body… It blinds me. You're perfect.");
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
      });
      html('<br><br>');
    }
    text(' ');
    if (s.saynow === 2) {
      text(' ');
      if (s.willpower <= 0) {
        text(' ');
        if (s.descroll === 1) {
          text(
            'The girl looks straight at you, paying attention to any commands that you might throw at her. She strokes carefully along the side of your body while responding:',
          );
        }
        text(' ');
        if (s.descroll === 2) {
          text(
            " The girl blushes at your words and looks down on the floor, unable to cherish your affection because of her broken willpower. A long moment passes before she's able to look up again, but now, her gaze expresses full submissiveness: ",
          );
        }
        text(' ');
        if (s.descroll === 3) {
          text("The girl gives you a mechanical response that's devoid of both arousal and rejection:");
        }
        text(' ');
        if (s.descroll >= 4) {
          text('Your obedient ');
          if (s.wsex >= 1) {
            text('wife');
          } else {
            text('slave');
          }
          text(" responds in a way that's supposed to sound as pleasing as possible:");
        }
        html('<br><br>');
        el('b', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (s.descroll2 === 1) {
            text('And I… I feel much for you too, ');
            show(s.callname, '$callname');
            text(". You're perfect. ");
            if (s.action === 7) {
              text('Thanks for liking my pussy so much.');
            }
          }
          text(' ');
          if (s.descroll2 === 2) {
            text("Just tell me… if there’s anything else you want me to do. I'm ready to serve you.");
          }
          text(' ');
          if (s.descroll2 === 3) {
            text('I hope you’re satisfied with me, ');
            show(s.callname, '$callname');
            text(". I’m here to serve you. And… I'm glad you like me. ");
            if (s.action === 7) {
              text("I'm glad you like my pussy.");
            }
          }
          text(' ');
          if (s.descroll2 === 4) {
            text('MMh… You’re such a kind master… ');
            show(s.callname, '$callname');
            text('. I really love you.');
          }
          text(' ');
          if (s.descroll2 === 5) {
            text('I’m here to serve you, ');
            show(s.callname, '$callname');
            text('. Just command me and I’ll get right on it.');
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (s.chance <= 0 && s.willpower >= 1) {
        text(' ');
        t.charm = true;
        text(' ');
        include('Fail');
        html('<br><br>');
        if (s.arousal >= 2) {
          s.descroll -= 1;
        }
        if (s.masterlove >= 40) {
          s.descroll -= 1;
        }
        if (s.descroll <= 1) {
          text("Your words sound slightly off, and you're unsuccessful in getting the desired appreciation from ");
          show(s.girlname, '$girlname');
          text(', who turns silent and uneasy by your affectionate approach.');
        }
        text(' ');
        if (s.descroll === 2) {
          text(
            'You misjudge the current situation and sound too awkward. Your words don’t have their desired effect at all. Instead, ',
          );
          show(s.girlnames, '$girlnames');
          text(' ');
          if (s.arousal >= 0) {
            text('slightly');
          } else {
            text('even more');
          }
          text(' turned off by your attempt at sweet-talking her.');
        }
        text(' ');
        if (s.descroll === 3) {
          html(
            "The girl doesn't respond, and you suspect that your words have had the opposite effect of what you intended. <br>" +
              '<br>' +
              'The long awkward silence that follows further confirms your botched attempt at sweet talking her.',
          );
        }
        text(' ');
        if (s.descroll >= 4) {
          text(
            "You're not getting any positive effect with your words, which seem to have startled the girl rather than pleasing her. ",
          );
        }
        text(' ');
        if (s.descroll >= 4) {
          html('<br><br>');
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (s.willpower <= 29) {
              text(' ');
              if (s.descroll2 === 1) {
                text('Ehh… Okay, I get it.');
              }
              text(' ');
              if (s.descroll2 === 2) {
                text('I’m sorry, ');
                show(s.callname, '$callname');
                text(', but what are your intentions, actually?');
              }
              text(' ');
              if (s.descroll2 === 3) {
                text("I’m sorry… (cough)… Something's stuck in my throat…");
              }
              text(' ');
              if (s.descroll2 === 4) {
                text('Umm… Okay… thanks, I guess… ');
                if (s.action === 7 && s.arousal >= 1 && s.willpower >= 10) {
                  text('Now, stop talking and continue with your tongue.');
                }
                text(' ');
              }
              text(' ');
              if (s.descroll2 === 5) {
                text('…Okay… Thank you… (awkward look) ');
                if (s.action === 7 && s.arousal >= 1) {
                  text('Please, continue with your tongue.');
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.willpower >= 30) {
              text(' ');
              if (s.descroll2 === 1) {
                text(
                  'You don’t sound genuine. I think you have other intentions than just to fill my ears with sugar…',
                );
              }
              text(' ');
              if (s.descroll2 === 2) {
                text('What are you up to? Are you trying to get me into bed? ');
                if (s.arousal <= 0) {
                  text(" That's not something I'm interested in right now to be honest!");
                } else {
                  text("You'll have to try harder if that's ever gonna happen!");
                }
                if (s.action === 7 && s.arousal >= 1) {
                  text("You have to satisfy yourself with workin' my pussy like you're doing.");
                }
                text(' ');
              }
              text(' ');
              if (s.descroll2 === 3) {
                text('I’m not in the mood to be intimate with you right now… ');
                if (s.action === 7) {
                  text('Other than with your tongue working my pussy.');
                }
                text(' ');
              }
              text(' ');
              if (s.descroll2 === 4) {
                text('Well… Yeah… Okay…');
              }
              text(' ');
              if (s.descroll2 === 5) {
                text('I think you’re up to something. What do you want with me, really? ');
                if (s.action === 7 && s.arousal >= 1) {
                  text('Please, just go back down with your tongue, okay?');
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
        s.arousal -= 1;
        text(' ');
      }
      text(' ');
      if (s.chance >= 1 && s.willpower >= 1) {
        text(' ');
        t.charm = true;
        text(' ');
        include('Success');
        html('<br><br>');
        if (s.descroll === 1) {
          text('The girl smiles back at you, obviously affected by your kind words.');
        }
        text(' ');
        if (s.descroll === 2) {
          text('Your words succeed in pulling the girl into a better state of comfort and relaxation. ');
          if (s.arousal <= 0) {
            text('She gives you a careful, but probably genuine, smile in return.');
          }
        }
        text(' ');
        if (s.descroll === 3) {
          show(s.girlname, '$girlname');
          text(' breaks out in a smile, obviously feeling better about her current situation. ');
          if (s.action === 7) {
            text('She rubs the insides of her thighs and ask you to continue licking her pussy.');
            s.lickround = 0;
          }
        }
        text(' ');
        if (s.descroll >= 4) {
          text(
            'You’re met by an affectionate smile in return as your words have their desired effect on the girl, who’s now feeling much more relaxed in your presence.',
          );
        }
        html('<br><br>');
        el('b', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (s.masterlove >= 10 && s.scarefactor <= 1) {
            text(' ');
            if (s.descroll2 === 1) {
              text('Oow… thanks…');
            }
            text(' ');
            if (s.descroll2 === 2) {
              text('Yeah… This is good… Mmh… ');
              if (s.action === 7) {
                text('Please, get your tongue back down there and do me… Mmm… ');
                s.lickround = 0;
                s.arousal += 2;
              }
            }
            text(' ');
            if (s.descroll2 === 3) {
              text('Mmh… Thanks…');
            }
            text(' ');
            if (s.descroll2 === 4) {
              text('I really like this… Thanks by the way… ');
            }
            text(' ');
            if (s.descroll2 === 5) {
              text('Hehe… Okay, thanks… (Smiling) ');
            }
            text(' ');
          }
          text(' ');
          if (s.masterlove <= 9 || s.scarefactor >= 2) {
            text(' ');
            if (s.descroll2 === 1) {
              text(
                "Mmh… I like this too. But you must improve your manners, please! I hope you've learned your lesson to act kinder. ",
              );
            }
            text(' ');
            if (s.descroll2 === 2) {
              text('Yeah… I guess I like it too, but you must treat me better from now on, please? ');
            }
            text(' ');
            if (s.descroll2 === 3) {
              text(
                "M,h… Could you promise me to be more careful from now on? Tha’d be great… I don’t like it when you're mean to me.",
              );
            }
            text(' ');
            if (s.descroll2 === 4) {
              text('Thanks! I like this… But you have to be more kind to me in the future. Okay?');
            }
            text(' ');
            if (s.descroll2 === 5) {
              text('Well, thanks… I guess… (Smile)');
            }
            text(' ');
          }
          text(' ');
        });
        text(' ');
        if (s.arousal < t.sedarousalcap) {
          s.arousal += 1;
        }
        text(' ');
        if (s.happiness <= 79) {
          s.happiness += 1;
        }
        text(' ');
        if (s.descroll >= 4) {
          s.masterlove += 1;
        }
        text(' ');
      }
      text(' ');
      s.event7 = false;
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.saynow === 2) {
    s.saynow = 0;
  }
  html('<br>');
}
