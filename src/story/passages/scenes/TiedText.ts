// Migrated from Twine passage "TiedText".
import { el, html, include, random, s, setup, show, t, text } from '../../api';

export const meta = { name: 'TiedText', tags: [] };

export default function p_TiedText() {
  s.descroll = random(1, 5);
  text(' ');
  s.descroll2 = random(1, 5);
  text(' ');
  s.descroll3 = random(1, 5);
  text(' ');
  include('BondRules');
  text('  ');
  if (
    t.npc.status === 5 &&
    t.npc.willpower >= 5 &&
    setup.raanaEffectiveCorruptionV16109(t.npc, t.npc.likesadist) <= 39
  ) {
    text(' ');
    s.chance -= 50;
    text(' ');
  }
  text(' ');
  if (
    t.npc.status === 5 &&
    t.npc.willpower >= 5 &&
    setup.raanaEffectiveCorruptionV16109(t.npc, t.npc.likesadist) <= 49
  ) {
    text(' ');
    s.chance -= 10;
    text(' ');
  }
  text(' ');
  if (t.npc.traitrhea >= 1) {
    text(' ');
    s.chance += t.npc.traitrhea;
    text(' ');
  }
  text(' ');
  if (t.npc.traitrhea >= 50 && t.npc.scarefactor <= 1) {
    text(' ');
    s.chance += 40;
    text(' ');
  }
  text(' ');
  if (s.bondspecial1 === true) {
    s.chance += 108;
  }
  text(' ');
  s.descroll4 = random(1, 7);
  text(' ');
  if (s.action === 0) {
    text(' ');
    s.pic = 58;
    text('  ');
    if (s.offcloth === 1) {
      text(' ');
      t.forceun = true;
      text(' ');
      if (s.naked !== true) {
        html(' <strong>You: </strong>');
        el('em', {}, () => {
          text(' ');
          if (t.bday !== true) {
            text(' ');
            if (s.descroll4 === 1) {
              text(' ');
              if (s.age <= 19) {
                text('Come here. Time to strip and spread those legs.');
              } else {
                text("We're gonna have some fun together and I know you're going to like this, ");
                show(s.girlname, '$girlname');
                text('.');
              }
              text(' ');
            }
            text(' ');
            if (s.descroll4 === 2) {
              text("Now I'm gonna make you scream – from pleasure. Come here, ");
              show(s.girlname, '$girlname');
              text('!');
            }
            text(' ');
            if (s.descroll4 === 3) {
              if (s.age <= 19) {
                text('I think this little lady needs a serious lesson. Come with me!');
              } else {
                text("You're in need of a serious lesson. This way!");
              }
              text(' ');
            }
            text(' ');
            if (s.descroll4 === 4) {
              text("I'm gonna teach you a thing or two about humility. This way!");
            }
            text(' ');
            if (s.descroll4 === 5) {
              text("This way! We're in for a long session and you're gonna enjoy every second of it, I promise.");
            }
            text(' ');
            if (s.descroll4 === 6) {
              if (s.age <= 19) {
                text("I'm gonna teach that young little cunt of yours a serious lesson. Follow me.");
              } else {
                text("Now come with me, I'm gonna teach you a lesson!");
              }
              text(' ');
            }
            text(' ');
            if (s.descroll4 === 7) {
              text('Time for a lesson, ');
              show(s.girlname, '$girlname');
              text(". You'll beg me to fuck you harder before I'm done with you.");
            }
            text(' ');
          } else {
            text(' ');
            if (s.failedbirth !== true) {
              text(' ');
              if (s.descroll4 === 1) {
                text('My sweet, sweet ');
                show(s.girlname, '$girlname');
                text(". I have something really special planned for you tonight. You've just turned ");
                show(s.age, '$age');
                text(
                  ". That means your body's gonna have to endure even more depraved sex than what it's used to. We'll try something new tonight. Come here!",
                );
              }
              text(' ');
              if (s.descroll4 === 2) {
                text(
                  "How's my little birthday girl doing? Normal girls would spend their special day in Amber Mall or together with friends. You, on the other hand, will be down in ",
                );
                if (s.masterage >= 45) {
                  text("an old man's");
                } else {
                  text("your perverted slave keeper's");
                }
                text(' dungeon, enduring all his new devices. How does that make you feel? Off with your clothes!');
              }
              text(' ');
              if (s.descroll4 === 3) {
                text('Magic. ');
                show(s.age, '$age');
                text(
                  " years old today. Do you know how we'll celebrate that? By making you cum at least ten times. Come with me!",
                );
              }
              text(' ');
              if (s.descroll4 === 4) {
                text(
                  "Now that you're getting old, I think we have to tune up your training a bit. Yeah, you heard me. This birthday will end in the training room. Come with me!",
                );
              }
              text(' ');
              if (s.descroll4 === 5) {
                text(
                  "Alright, princess. It's your birthday today and I've got something really special planned for you, ",
                );
                if (s.age <= 19) {
                  text('young lady.');
                } else {
                  text('sweety!');
                }
                text(' Come with me!');
              }
              text(' ');
              if (s.descroll4 >= 6) {
                text('So cool. Turning ');
                show(s.age, '$age');
                text(
                  ". Does that make you feel special? I've waited for this day. We gonna spend some quality time down in the training room, where I'll show you what this new year will bring for you. And you're gonna enjoy every second of it. Come with me!",
                );
              }
              text(' ');
            } else {
              text(
                " Okay! You don’t wanna do this the easy way, princess? We're celebrating you tonight. Come with me! ",
              );
            }
            text(' ');
          }
          text(' ');
        });
        html('<br><br>');
        if (s.descroll === 1) {
          text('You grab the girl and pull her toward you before starting to take her clothes off.');
        }
        text(' ');
        if (s.descroll === 2) {
          text('You start undressing the girl in a dominating way, smiling hungrily at her naked body.');
        }
        text(' ');
        if (s.descroll === 3) {
          text('You place yourself close to ');
          show(s.girlname, '$girlname');
          text(" and give her a dominant gaze, signaling that you're the one in charge in this household.");
        }
        text(' ');
        if (s.descroll === 4) {
          text('You take a leap toward ');
          show(s.girlname, '$girlname');
          text(", grab the girl's waist and start to pull her clothes off.");
        }
        text(' ');
        if (s.descroll === 5) {
          text(
            "After squeezing and fondling her body for a couple of seconds, you begin to take of the girl's clothes with a dominating determination. ",
          );
        }
        text(' ');
      } else {
        html(' <strong>You: </strong>');
        el('em', {}, () => {
          text(' ');
          if (t.bday !== true) {
            text(' ');
            if (s.descroll4 === 1) {
              text('Such a cute little body, all naked and ready. Follow me!');
            }
            text(' ');
            if (s.descroll4 === 2) {
              if (s.age <= 19) {
                text('Walking around butt-naked with that young ass of yours. ');
                if (s.masterage >= 45) {
                  text('Makes this old coot way too horny.');
                }
                text(" Time to teach it a lesson. I can't control myself.");
              } else {
                text('Now those cute buttocks are going to spread really good for me. This way!');
              }
              text(' ');
            }
            text(' ');
            if (s.descroll4 === 3) {
              text(
                "I'm gonna teach that cute body of yours a lesson. And you're gonna enjoy every second of it. Come with me!",
              );
            }
            text(' ');
            if (s.descroll4 === 4) {
              text("I'm gonna make that naked body of yours shiver from ecstasy. Come with me!");
            }
            text(' ');
            if (s.descroll4 === 5) {
              if (s.age <= 19) {
                text(
                  "Now I'm gonna teach this naked young lady a lesson. Come with me. Time to spread those buttocks!",
                );
              } else {
                text('Time for a lesson, ');
                show(s.girlname, '$girlname');
                text('. Get over here!');
              }
              text(' ');
            }
            text(' ');
            if (s.descroll4 === 6) {
              if (s.age <= 19) {
                text(
                  "You're gonna feel this, little princess! This way! You're gonna scream from pleasure when I'm done with you.",
                );
              } else {
                text('This way! Time for a lesson!');
              }
              text(' ');
            }
            text(' ');
            if (s.descroll4 === 7) {
              text('I think I need to teach that naked hiney a lesson. Come with me!');
            }
            text(' ');
          } else {
            text(' ');
            if (s.descroll4 === 1) {
              text(
                "Oh… Standing here, all naked and ready on her birthday. I'm gonna show you how we celebrate young women in my household. Come with me!",
              );
            }
            text(' ');
            if (s.descroll4 === 2) {
              text(
                "All naked and ready… For her special present. I'm gonna make you cum, at least ten times, to celebrate this occasion. Come with me ",
              );
              show(s.girlname, '$girlname');
              text('. Down to the dungeon!');
            }
            text(' ');
            if (s.descroll4 === 3) {
              text('My naked, little ');
              show(s.girlname, '$girlname');
              text(
                ". Getting so old. Yeah, it's your special day, and I've got something really special planned for you tonight. We're going to the dungeon. Now! Come with me!",
              );
            }
            text(' ');
            if (s.descroll4 === 4) {
              text(
                "Hey, why are you shivering? You know what we're gonna do now, right? A long, ecstatic session down in my dungeon. To celebrate our lovely girl! Wow, ",
              );
              show(s.age, '$age');
              text(
                " years old. More than ready to getting pulled through her Master's darkest desires. Come with me! Let's go!",
              );
            }
            text(' ');
            if (s.descroll4 >= 5) {
              text('Hey, ');
              show(s.girlname, '$girlname');
              text(
                ". Sweet… You look like an angel standing there, all naked and ready for her birthday present. You know what that is? Large dildos up your ass, your Master's belt over your butt, when he's not groping your cunt. Yeah, you heard me. Let's go!",
              );
            }
            text(' ');
          }
          text(' ');
        });
        html('<br><br> You grab the naked girl and begin to push her toward the training room.  ');
      }
      html('<br><br>');
      if (s.willpower <= 0 && setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39) {
        text(' ');
        if (s.descroll2 === 1) {
          text(
            'She doesn’t offer any resistance, knowing her place in your household and that your will is the law governing her life. ',
          );
          if (s.naked !== true) {
            text(
              'The girl stands naked in front of you after less than 30 seconds. She looks at you with submissive eyes and shows absolutely no signs of shame in exposing her body.',
            );
          }
        }
        text(' ');
        if (s.descroll2 === 2) {
          show(s.girlname, '$girlname');
          text(' crawls into a defensive posture but doesn’t resist when you ');
          if (s.naked !== true) {
            text('undress');
          } else {
            text('manhandle');
          }
          text(
            ' her, knowing that she’s your sex slave and that she will comply with every act that you choose to put her through.',
          );
          s.willpower -= 1;
        }
        text(' ');
        if (s.descroll2 === 3) {
          text(' ');
          show(s.girlname, '$girlname');
          text(
            ' remains motionless as you have your way with her. She occasionally let out a moan but doesn’t resist or complain in any way. The girl straightens herself and offers not even the slightest form of resistance, like the obedient fuck toy she is. ',
          );
        }
        text(' ');
        if (s.descroll2 === 4) {
          text(
            'Except for covering her breasts and face with her hands, the girl doesn’t protest or resist when you start to ',
          );
          if (s.naked !== true) {
            text('tear her clothes off');
          } else {
            text('pull her toward her unfortunate fate');
          }
          text(
            ". It’s clear that your dominance is unnecessary – she probably would have undressed herself if you'd just command her.",
          );
        }
        text(' ');
        if (s.descroll2 === 5) {
          text('The girl doesn’t resist in any way, fully allowing you to handle her naked body in any way you like. ');
        }
        text(' ');
        s.bondready = 1;
        text(' ');
        s.tempstamina -= 1;
        text(' ');
        s.willpower -= 1;
        text(' ');
        s.masterlove -= 1;
        text(' ');
        s.getnaked = true;
        text(' ');
      }
      text(' ');
      if (s.willpower >= 1 && s.willpower <= 39 && setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39) {
        text(' ');
        if (s.descroll2 === 1) {
          text(
            'She turns stiff and resorts to a form of defensive resistance in response to your dominance. But you manage ',
          );
          if (s.naked !== true) {
            text('to pull every piece of clothing off her easily');
          } else {
            text('to shove her toward her unknown fate without facing any kind of resistance');
          }
          text(', since physical superiority is vastly in your favor. ');
          show(s.girlname, '$girlname');
          text(
            ' sits motionless and naked on the floor after less than a minute, shivering from nervousness over what’s coming up next.',
          );
        }
        text(' ');
        if (s.descroll2 === 2) {
          show(s.girlname, '$girlname');
          text(' tries to plead with you but stiffens and turns silent when you start ');
          if (s.naked !== true) {
            text('to take her clothes off');
          } else {
            text('pushing her toward the bondage training room');
          }
          text('.');
        }
        text(' ');
        if (s.descroll2 === 3) {
          text('You manage to subdue ');
          show(s.girlname, '$girlname');
          text(
            ' into a deep, primal stiffness with your way of dominating her. Your animalistic treatment sends shivers down the girl’s body as ',
          );
          if (s.naked !== true) {
            text('you start to rip her clothes of while pulling her toward your medieval bondage chamber');
          } else {
            text('you pull her toward your demonic chamber');
          }
          text(", where she's about to get racked up and left to her Master's mercy. ");
          if (
            setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) >= 15 &&
            setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 29
          ) {
            t.raanaRealCorrGuard109_5 =
              !setup.raanaLaraPendingV1699(t.npc) || (s.likesadist >= 15 && s.likesadist <= 29);
            html(
              '<br><br>' +
                " However, the girl’s shivers turn into passionate tremors after a couple of seconds. You've successfully turned ",
            );
            show(s.girlname, '$girlname');
            html(
              ' on by being dominant! <br><br> Her <strong>Corruption (+2)</strong> and <strong>' +
                'Affection (+4)</strong> toward you have increased! ',
            );
            if (t.raanaRealCorrGuard109_5) {
              s.likesadist += 2;
            }
            text(' ');
            s.masterlove += 4;
            text(' ');
            s.scarefactor -= 1;
            text(' ');
            s.arousal += 4;
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.descroll2 === 4) {
          text('After some futile attempts to counter your assault with half-hearted slaps, you manage to ');
          if (s.naked !== true) {
            text('pull every piece of clothing off her in less than a minute');
          } else {
            text('pull her body toward the bondage chamber and place her naked feet on the cold stone tiles');
          }
          text('. There, unclothed and disgraced, she looks up at you with a frightful but also curious gaze.');
        }
        text(' ');
        if (s.descroll2 === 5) {
          show(s.girlname, '$girlname');
          text(
            " tries to break herself free from the grip you’re holding around her wrists but she quickly realizes that her attempts are futile. That doesn’t stop her from continuing her half-hearted resistance, however, until she's finally standing on the cold stone floor inside your training room.",
          );
        }
        text(' ');
        if (s.descroll2 !== 3) {
          html(
            '<br><br> Her <strong>Happiness (-5)</strong> and <strong>Affection (-6)</strong>' +
              ' toward you have decreased! ',
          );
          s.masterlove -= 6;
          text(' ');
          s.humiliation += 1;
          text(' ');
          s.scarefactor += 2;
          text(' ');
          s.arousal -= 1;
          text(' ');
          s.happiness -= 5;
          text(' ');
        }
        text(' ');
        s.tempstamina -= 2;
        text(' ');
        if (s.willpower >= 30 && s.skillroll <= 30) {
          s.willpower -= 1;
        }
        text(' ');
        s.bondready = 1;
        text(' ');
        s.getnaked = true;
        text(' ');
        if (
          t.bday === true &&
          s.descroll2 !== 3 &&
          setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 29 &&
          s.failedbirth !== true
        ) {
          html(
            '<br><br>' +
              ' The fact that you use this occasion to celebrate her birthday has further instilled her with <strong>' +
              'Fear (+3)</strong>, lowered her <strong>WILLPOWER (-4)</strong>, <strong>Happiness (-7)</strong>' +
              ' and shattered her <strong>Affection (-5)</strong> toward you! ',
          );
          s.happiness -= 7;
          text(' ');
          s.afraid += 3;
          text(' ');
          s.willpower -= 4;
          text(' ');
          s.masterlove -= 5;
          text(' ');
          s.humiliation += 2;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.willpower >= 40 && setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39) {
        text(' ');
        if (s.descroll2 === 1) {
          text('At first, ');
          show(s.girlname, '$girlname');
          text(
            ' tries to resist you with all her might. You have a vast physical superiority, however, and the girl ends up ',
          );
          if (s.naked !== true) {
            text('naked');
          } else {
            text('pacified');
          }
          text(
            ' after a short wrestling match. She crawls into a defensive position on the floor and glares up at you.',
          );
        }
        text(' ');
        if (s.descroll2 === 2) {
          html(
            'The two of you start a wrestling match after plummeting down on the floor, exchanging slaps and trying to break free from each other. <br>' +
              '<br> Your physique is too overwhelming, however, resulting in ',
          );
          show(s.girlname, '$girlname');
          text(' becoming completely ');
          if (s.naked !== true) {
            text('undressed and docile');
          } else {
            text('docile');
          }
          text(
            ' after about a minute. She continues to lie motionless on the floor, with her chest heaving up and down from the exhausting fight. ',
          );
        }
        text(' ');
        if (s.descroll2 === 3) {
          text(
            " You're forced to straddle the girl to subdue her and she continues to flail her arms and curse at you despite your obvious advantage. It takes a long wrestling match before she turns ",
          );
          if (s.naked !== true) {
            text('completely naked and docile');
          } else {
            text('completely pacified');
          }
          html('.<br><br>');
          show(s.girlnames, '$girlnames');
          text(' defensive position and angry stare tell you that this match is far from over, however. ');
        }
        text(' ');
        if (s.descroll2 === 4) {
          show(s.girlname, '$girlname');
          html(' immediately resists your attempts at subduing her, primarily by taunts and shouts: <br><br>');
          if (s.girlid !== 13) {
            text(' ');
            if (s.descroll === 1) {
              el('strong', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              text(' ');
              el('em', {}, () => {
                text('Fuck you! Get away from me you ');
                if (s.masterage >= 40) {
                  text('old');
                }
                text(' perv!');
              });
            }
            text(' ');
            if (s.descroll === 2) {
              el('strong', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(' <em>Ouch! Who do you think you are? Some old man that can’t get a girl in any other way?</em>');
            }
            text(' ');
            if (s.descroll === 3) {
              el('strong', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(' <em>Leave me alone you fucking pervert!</em>');
            }
            text(' ');
            if (s.descroll === 4) {
              el('strong', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              text(' ');
              el('em', {}, () => {
                text('No! ');
                if (s.naked !== true) {
                  text('My clothes stay on!');
                } else {
                  text("I'm not coming with you.");
                }
                text(' Ouch! You fucking perv! Leave me alone!');
              });
            }
            text(' ');
            if (s.descroll === 5) {
              el('strong', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(' <em>Ouch! Stop! Why are you doing this? I’m not some perv-guy’s toy!</em>');
            }
            text(' ');
          } else {
            text(' ');
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            el('em', {}, () => {
              text(' ');
              if (s.descroll === 1) {
                text("Get your hands off me! I will sleep with you, but I'll never participate… Ouch!");
              }
              text(' ');
              if (s.descroll === 2) {
                text('What are you doing? Noo! Please, this is not what I meant…');
              }
              text(' ');
              if (s.descroll === 3) {
                text("Ouch! You're hurting me. I… I never agreed… Ouch!");
              }
              text(' ');
              if (s.descroll === 4) {
                text('We never… OUCH! We never said anything about this… No! Help! Someone! Please!');
              }
              text(' ');
              if (s.descroll === 5) {
                text(
                  'What are you doing? I never said anything about participating in something as perverted as this!',
                );
              }
              text(' ');
            });
            text(' ');
          }
          html("<br><br> She stumbles back and lands on her butt after you've pulled ");
          if (s.naked !== true) {
            text('the last garment from her body and pushed her down onto the cold stone floor');
          } else {
            text('her inside your training chamber');
          }
          text(', but she continues her rebellious posture and stares at you with a despiteful gaze. ');
        }
        text(' ');
        if (s.descroll2 === 5) {
          text('The physically inferior woman becomes ');
          if (s.naked !== true) {
            text('undressed');
          } else {
            text('pacified');
          }
          text(
            " after exchanging a few half-hearted shoves and you're finally able to observe her panting and delicate body standing naked on the floor in front of you.",
          );
        }
        html(
          '<br><br> Her <strong>Happiness (-10)</strong> and <strong>Affection (-12)</strong>' +
            ' toward you have decreased! ',
        );
        s.tempstamina -= 3;
        text(' ');
        s.happiness -= 10;
        text(' ');
        s.health -= 1;
        text(' ');
        if (s.willpower >= 50 && s.skillroll <= 30) {
          s.willpower -= 1;
        }
        text(' ');
        s.masterlove -= 12;
        text(' ');
        s.scarefactor += 2;
        text(' ');
        s.arousal -= 2;
        text(' ');
        s.bondready = 1;
        text(' ');
        s.getnaked = true;
        text(' ');
        if (t.bday === true && setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 29) {
          html(
            '<br><br>' +
              ' The fact that you use this occasion to celebrate her birthday has further instilled her with <strong>' +
              'Fear (+3)</strong>, lowered her <strong>WILLPOWER (-3)</strong>, <strong>Happiness (-7)</strong>' +
              ' and shattered her <strong>Affection (-5)</strong> toward you! ',
          );
          s.happiness -= 7;
          text(' ');
          s.afraid += 3;
          text(' ');
          s.willpower -= 3;
          text(' ');
          s.masterlove -= 5;
          text(' ');
          s.humiliation += 2;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) >= 40) {
        t.raanaRealCorrGuard109_6 = !setup.raanaLaraPendingV1699(t.npc) || s.likesadist >= 40;
        text(' ');
        if (s.descroll2 === 1) {
          show(s.girlname, '$girlname');
          text(' pants and moans as you ');
          if (s.naked !== true) {
            text('rip her clothes off and start pulling her toward your training chamber');
          } else {
            text('start pulling her toward your bondage chamber');
          }
          text(
            '. She doesn’t offer any resistance, instead taking pleasure in your dominant assault on her body. The girl continues to moan and strokes her pussy and belly with suggestive, erotic pulls that are hard enough to turn them reddish and sore. ',
          );
        }
        text(' ');
        if (s.descroll2 === 2) {
          text('Your assault has clearly aroused ');
          show(s.girlname, '$girlname');
          text(' and she allows you to ');
          if (s.naked !== true) {
            text('undress and');
          }
          text(
            " manhandle her all the way toward your training room. When the girl's finally reached her destination, she stands herself wide-legged in front of you, fondling her breast and letting you know that her body is ready to please you in any way you want.",
          );
        }
        text(' ');
        if (s.descroll2 === 3) {
          show(s.girlname, '$girlname');
          html(
            ' voluntarily follows your lead without any objections or resistance. She allows you to shove her into the training room, eyes begging you to treat her like a fuck toy. <br>' +
              '<br>',
          );
          t.ran = random(1, 10);
          el('strong', {}, () => {
            show(t.girlname, '_girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (t.ran === 1) {
              text("I'm trembling, ");
              show(s.callname, '$callname');
              text('... I’ve been waiting all day for this moment.');
            }
            text(' ');
            if (t.ran === 2) {
              text("Mmmh… I can hardly stand still. My heart won't stop racing.");
            }
            text(' ');
            if (t.ran === 3) {
              text("(Smiles) Don't stop, even if I tell you to, okay?");
            }
            text(' ');
            if (t.ran === 4) {
              text('Everything’s set exactly how you like it, ');
              show(s.callname, '$callname');
              text('. I’m ready.');
            }
            text(' ');
            if (t.ran === 5) {
              text('MMh… Show me how a naughty, disobedient girl should be treated, ');
              show(s.callname, '$callname');
              text('…');
            }
            text(' ');
            if (t.ran === 6) {
              text('I woke up thinking about this… Mmh…');
            }
            text(' ');
            if (t.ran === 7) {
              text('Mmh… I want to make you proud.');
            }
            text(' ');
            if (t.ran === 8) {
              text('The way you looked at me earlier, ');
              show(s.callname, '$callname');
              text('… I knew today would be special.');
            }
            text(' ');
            if (t.ran === 9) {
              text('My body, my mind... all yours.');
            }
            text(' ');
            if (t.ran === 10) {
              text('Please, Master. Let me show you how much I’ve learned. I’m so ready.');
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
        if (s.descroll2 === 4) {
          show(s.girlname, '$girlname');
          text(' doesn’t obstruct her ');
          show(t.callyou, '_callyou');
          text(" in any way – you're free to ");
          if (s.naked !== true) {
            text('undress');
          } else {
            text('grope');
          }
          text(
            " the girl in any way you want and your rough treatment only excites her more. She's shivering from aroused nervousness after getting inside the chamber and can’t seem to wait for you to continue her punishment.",
          );
          if (t.raanaRealCorrGuard109_6) {
            s.likesadist += 1;
          }
        }
        text(' ');
        if (s.descroll2 === 5) {
          text('Your violent treatment of ');
          show(s.girlnames, '$girlnames');
          html(' body makes her very aroused. <br><br>');
          if (s.descroll === 1) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text('Ohhh, yes master. ');
              if (s.naked !== true) {
                text('Tear the clothes off my body! I have no need for them! I am your naked, obedient cock-whore!');
              } else {
                text("Punish me. I've deserved it.");
              }
            });
          }
          text(' ');
          if (s.descroll === 2) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(" <em>Oouuww… please, treat me bad, I deserve it! I've been naughty!</em>");
          }
          text(' ');
          if (s.descroll === 3) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(
              ' <em>' +
                'Ouuch… yes, punish me, I’ve been a bad girl! I’ve been touching myself when thinking about your cock. Please fuck me hard in the ass, make me scream!</em>',
            );
          }
          text(' ');
          if (s.descroll === 4) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>OOohhh…. MMhhhh…. Yes, Ouch! Yes, I deserve this!</em>');
          }
          text(' ');
          if (s.descroll === 5) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Yeees! Punish me! Make my filthy, little body naked and punish it really hard!</em>');
          }
          html(
            '<br><br>' +
              " After a struggle that's more of a role-play than a real fight, the girl stands ready in front of you inside your training room, trembling from aroused nervousness and stroking her pussy and belly with shivering, excited hands.  ",
          );
          s.masterlove += 1;
          text(' ');
        }
        text(' ');
        s.arousal += 1;
        text(' ');
        if (s.happiness <= 39) {
          s.happiness += 1;
        }
        text(' ');
        if (t.bday === true) {
          html(
            '<br><br>' +
              ' Using this occasion to celebrate her birthday was a good choice. She obviously likes your depraved words, which have increased her <strong>' +
              'Happiness (+4)</strong> and <strong>Affection (+5)</strong> toward you!  ',
          );
          s.happiness += 4;
          text(' ');
          s.masterlove += 5;
          text(' ');
          s.humiliation += 2;
          text(' ');
        }
        text(' ');
        s.bondready = 1;
        text(' ');
        s.getnaked = true;
        text('  ');
      }
      text('  ');
    }
    text('  ');
    if (s.offcloth === 2) {
      text(' ');
      s.descroll = random(1, 7);
      text(' ');
      s.descroll3 = random(1, 4);
      text(' ');
      if (s.descroll3 === 1) {
        text('You give ');
        show(s.girlname, '$girlname');
        text(" a confident smile and display her a piece of rope, holding it almost like it's an artifact:");
      }
      text(' ');
      if (s.descroll3 === 2) {
        text('You snap your fingers and point down toward the floor, shouting determinedly:');
      }
      text(' ');
      if (s.descroll3 === 3) {
        text("You're almost shouting out your command, while looking at ");
        show(s.girlname, '$girlname');
        text(' with a fright-inducing determination:');
      }
      text(' ');
      if (s.descroll3 === 4) {
        if (s.naked !== true) {
          text('You grab one of ');
          show(s.girlnames, '$girlnames');
          text(' garments and tug at it disrespectfully while yelling out:');
        } else {
          text('You grab ');
          show(s.girlnames, '$girlnames');
          text(' naked body and pull it toward you with a painful jerk.');
        }
      }
      html('<br><br>');
      el('em', {}, () => {
        text(' ');
        if (t.bday !== true) {
          text(' ');
          if (s.naked !== true) {
            text(' ');
            if (s.descroll === 1) {
              text("It's time for some delightful sex down in the dungeon. Take off your clothes. Now!");
            }
            text(' ');
            if (s.descroll === 2) {
              text("I'm gonna teach you the art of true pleasure, ");
              show(s.girlname, '$girlname');
              text('. But every piece of clothing must come off first. Undress');
              if (s.body === 1) {
                text(', young lady');
              }
              text('!');
            }
            text(' ');
            if (s.descroll === 3) {
              text(
                "It's time for this little slave to satisfy my desires. Come with me! You're gonna scream from pleasure when I'm done with you.",
              );
            }
            text(' ');
            if (s.descroll === 4) {
              text(
                "I'm gonna let you taste my special devices but I want that sweet body of yours completely naked before we begin. Come on! Off with 'em!",
              );
            }
            text(' ');
            if (s.descroll === 5) {
              text('Take your clothes off and come with me. Now! I want you naked in the dungeon in 30 seconds!');
            }
            text(' ');
            if (s.descroll === 6) {
              if (s.age >= 20 || s.daysa >= 5) {
                text("Clothes off. Now. I'm gonna tie you up and have some fun. We're gonna have some fun!");
              } else {
                text(
                  "We're gonna go to my brother's old training room. He used to mold young women like you into obedient fuck toys down there. I'm so looking forward to make you cum, ",
                );
                show(s.girlname, '$girlname');
                text('. CLOTHES OFF!');
              }
            }
            text(' ');
            if (s.descroll === 7) {
              text("We're gonna have some fun in my little dungeon. ");
              if (s.naked !== true) {
                text('Take your clothes off and follow me. Now!');
              } else {
                text('Now move that naked butt and come with me.');
              }
            }
            text(' ');
          } else {
            text(' This wonderful, naked body just begs for some hard sex, doesn’t it? Follow me. ');
          }
          text(' ');
        } else {
          text(' ');
          if (s.descroll === 1) {
            text('Now this is a very special day for you, ');
            show(t.callit, '_callit');
            text(
              ". It's your birthday. And we're gonna celebrate that down in my dungeon tonight. Your naked legs, dripping with pussy juice, as I manhandle that cute little ass. Follow me!",
            );
          }
          text(' ');
          if (s.descroll === 2) {
            text(
              "There's a tradition in this household, concerning the birthdays of our female inhabitants. As a token of their Master's appreciation, the girl gets as many lashes as her new age, times three. To prepare her for future hardships. Follow me, ",
            );
            show(s.girlname, '$girlname');
            text("! It's time! You're gonna enjoy this.");
          }
          text(' ');
          if (s.descroll === 3) {
            text('Sweet ');
            show(s.age, '$age');
            text(". It's your special day today. How does it feel? ");
            if (s.age <= 20) {
              text('A big girl.');
            }
            text(
              " Now I'm gonna give you a very, very special present, down in the dungeon. This will be something you'll remember for years. Come with me! Now!",
            );
          }
          text(' ');
          if (s.descroll >= 4) {
            text(
              "A new year for you. That means we'll turn up your training a notch. A really depraved notch! Follow me, ",
            );
            show(t.callit, '_callit');
            text("! We're gonna celebrate - and my belt'll do all the singing!");
          }
          text(' ');
        }
        text(' ');
      });
      html('<br><br>');
      if (s.willpower <= 0 || setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) >= 40) {
        text(' ');
        s.descroll3 = random(1, 4);
        text(' ');
        if (s.descroll3 === 1) {
          text(
            'She looks at you with a combination of fear and respect. The answer contains nothing else than total compliance:',
          );
        }
        text(' ');
        if (s.descroll3 === 2) {
          text('She reacts like a domesticated animal and answers back obediently:');
        }
        text(' ');
        if (s.descroll3 === 3) {
          text('Her answer contains nothing but pure obedience:');
        }
        text(' ');
        if (s.descroll3 === 4) {
          text(
            "There's no resistance at all. You're able to manhandle your slave as much as you want, and her answer is full of obedience:",
          );
        }
        html('<br><br>');
        el('em', {}, () => {
          text(' ');
          if (s.descroll2 === 1) {
            text('Of… of course, ');
            show(s.callname, '$callname');
            text('. Thank you for… teaching me about humility. ');
            if (t.bday === true) {
              text('And for… celebrating me.');
            }
            text(' ');
          }
          text(' ');
          if (s.descroll2 === 2) {
            el('em', {}, () => {
              text('Yes. Of course. ');
              if (s.naked !== true) {
                text('I’ll get naked and ready for you, master.');
              }
            });
          }
          text(' ');
          if (s.descroll2 === 3) {
            text('I… I… hope… I hope that you’ll enjoy my body, ');
            show(s.callname, '$callname');
            text('. ');
            if (s.naked !== true) {
              text("I'll get undressed right away!");
            }
            text(' ');
            if (t.bday === true) {
              text('Thank you for… remembering my special day and all.');
            }
            text(' ');
          }
          text(' ');
          if (s.descroll2 === 4) {
            text('Alright, of course master. Thank you... ');
            if (t.bday === true) {
              text("I'm really glad you remembered my birthday.");
            }
            text(' ');
          }
          text(' ');
          if (s.descroll2 === 5) {
            text('Your wish is my command, ');
            show(s.callname, '$callname');
            text('! I hope I learn something new from this. ');
            if (t.bday === true) {
              text("I'm gonna need all that… preparation now that I'm growing older.");
            }
            text(' ');
          }
          text(' ');
        });
        html('<br><br>');
        if (s.naked !== true) {
          text(' ');
          if (s.descroll === 1) {
            text(
              'The girl starts taking her clothes off and stands naked in front of you after less than thirty seconds.',
            );
          }
          text(' ');
          if (s.descroll === 2) {
            text(
              'The girl slides her clothes off while sticking her ass out and moving her body suggestively, attempting to entice you even further. ',
            );
            if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 29) {
              text('A slight tremor reveals a palpable sense of uneasiness running through ');
              show(s.girlname, '$girlname');
              text(', however. Her act is probably fake.');
            }
          }
          text(' ');
          if (s.descroll === 3) {
            text(
              'Your obedient slave hurries her clothes off and stands naked in front of you after less than 20 seconds, without any apparent shame.',
            );
          }
          text(' ');
          if (s.descroll === 4) {
            text(
              "The girl looks at you with obedient eyes while she's undressing herself, making sure that her master gets a good look at the entire procedure. ",
            );
            show(s.girlnames, '$girlnames');
            text(' soon standing wide-legged and completely naked in front of you.');
          }
          text(' ');
          if (s.descroll >= 5) {
            text('After obediently removing all of her clothes, ');
            show(s.girlname, '$girlname');
            text(' stands before you, touching her ');
            if (s.body >= 3) {
              text('naked');
            } else {
              text('teenage');
            }
            text(' belly, thighs, and pussy-lips with her hands, attempting to please and arouse you even further.');
          }
          text(' ');
          s.getnaked = true;
          text(' ');
        } else {
          text(' The girl readies herself without any complaints. ');
        }
        text(' ');
        s.bondready = 1;
        text(' ');
        s.pic = 58;
        text(' ');
        t.forceun = true;
        text(' ');
        s.humiliation += 1;
        text(' ');
      }
      text(' ');
      if (
        s.willpower >= 1 &&
        s.willpower <= 24 &&
        setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39 &&
        s.chance <= 0
      ) {
        text(' ');
        if (s.descroll2 === 1) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text('Must I… Please? Okay, just… don’t do anything I don’t want, okay… ');
            if (t.bday === true) {
              text('This is so… sick… A dinner would be enough…');
            }
            text(' ');
          });
          html('<br><br>');
        }
        text(' ');
        if (s.descroll2 === 2) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text('I… I don’t know if I… Well, okay. But please be gentle. ');
            if (t.bday === true) {
              text('Fuck… This feel so sick…');
            }
            text(' ');
          });
          html('<br><br>');
        }
        text(' ');
        if (s.descroll2 === 3) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>(Sigh) Well okay, I’ll do it, but please promise to be careful.</em><br><br>');
        }
        text(' ');
        if (s.descroll2 === 4) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(
            " <em>Noo… Please, that’s just too disgraceful. Okay, I'll do it, if you promise to be careful.</em>" +
              '<br><br>',
          );
        }
        text(' ');
        if (s.naked !== true) {
          text(' ');
          if (s.descroll === 1) {
            text(
              "The girl starts to undress after a moment of hesitation. She's expressing a faint notion of discomfort and tries to hide her pussy with an outstretched hand after getting naked.",
            );
          }
          text(' ');
          if (s.descroll === 2) {
            text(
              "You have to repeat your command one more time before the girl starts to undress, slowly and hesitantly. She's obviously finding this ordeal very awkward. ",
            );
          }
          text(' ');
          if (s.descroll === 3) {
            text(
              "The girl surrenders and starts to undress after you've repeated your command one more time. It takes over a minute before she's finally standing naked in front of you. ",
            );
          }
          text(' ');
          if (s.descroll === 4) {
            text(
              'The girl starts to undress hesitantly. She glares at you during the awkward ordeal, expressing both discomfort and aversion. ',
            );
          }
          text(' ');
          if (s.descroll >= 5) {
            text(
              " You need to remind her one more time who's in charge before she starts to undress and it takes almost a minute for her to finally become naked and ready. ",
            );
          }
          text(' ');
          s.getnaked = true;
          text(' ');
        } else {
          text(' The girl readies herself hesitantly. ');
        }
        text(' ');
        s.pic = 58;
        text(' ');
        s.masterlove -= 1;
        text(' ');
        if (s.descroll2 >= 4) {
          s.willpower -= 1;
        }
        text(' ');
        s.happiness -= 2;
        text(' ');
        s.humiliation += 2;
        text(' ');
        s.arousal -= 1;
        text(' ');
        s.scarefactor += 1;
        text(' ');
        s.bondready = 1;
        text(' ');
      }
      text(' ');
      if (s.willpower >= 25 && setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39 && s.chance <= 0) {
        text(' ');
        t.mani = true;
        text(' ');
        include('Fail');
        html('<br><br>');
        if (t.bday === true) {
          s.failedbirth = true;
        }
        s.refuse2 = true;
        if (s.descroll3 === 1) {
          text(
            "She looks at you with contempt, frowning and shaking her head, obviously not willing to take heed to any of your commands. She's almost yelling back:",
          );
        }
        text(' ');
        if (s.descroll3 === 2) {
          text(
            'She looks at you with contempt and defiance, refusing to take part in anything involving a rope right now:',
          );
        }
        text(' ');
        if (s.descroll3 === 3) {
          text(
            "Your loud voice startles the girl but it doesn’t look like she'll heed your command. She answers back in a resolute tone:",
          );
        }
        text(' ');
        if (s.descroll3 === 4) {
          text('The girl pulls herself free from your grip and almost shouts out:');
        }
        html('<br><br>');
        el('em', {}, () => {
          text(' ');
          if (s.girlid === 54) {
            text(' ');
            if (s.descroll2 === 1) {
              text('Do not use that tone on me, brother ');
              show(s.pcFirstName, '$pcFirstName');
              text('. What did I tell you about the distractions a man might face? You are not ready.');
            }
            text(' ');
            if (s.descroll2 === 2) {
              text("No. I won't go into a session with that attitude.");
            }
            text(' ');
            if (s.descroll2 === 3) {
              text("No, brother. I had hoped you'd understood how we'd do this.");
            }
            text(' ');
            if (s.descroll2 === 4) {
              text("I cannot accept. And I don't want you to use that tone on me, brother ");
              show(s.pcFirstName, '$pcFirstName');
              text('.');
            }
            text(' ');
            if (s.descroll2 === 5) {
              text('That is not the way a guide should talk. I am ready when you are ready, brother ');
              show(s.pcFirstName, '$pcFirstName');
              text('.');
            }
            text(' ');
          } else {
            text(' ');
            if (s.descroll2 === 1) {
              text('(Nervous Laugh) No way! Don’t think you can command me like that.');
            }
            text(' ');
            if (s.descroll2 === 2) {
              text("Sorry, I'm not interested, okay? And I don’t like that tone.");
            }
            text(' ');
            if (s.descroll2 === 3) {
              text('No, I’ve had enough. I’m not your sex-toy, okay?');
            }
            text(' ');
            if (s.descroll2 === 4) {
              text("No. My clothes stay on and I'm not participating in anything.");
            }
            text(' ');
            if (s.descroll2 === 5) {
              text("No way. Just leave me alone, okay? I'm not interested!");
            }
            text(' ');
            el('em', {}, () => {
              html('<br><br> Her <strong>Affection (-4)</strong> toward you has decreased! ');
              s.masterlove -= 4;
              text(' ');
            });
          }
          text(' ');
          if (s.willpower <= 34) {
            s.willpower += 1;
          }
          text(' ');
          s.refuse1 = true;
          text(' ');
          s.refuse2 = true;
          text(' ');
          s.scarefactor += 2;
          text(' ');
          s.defcount += 1;
          text(' ');
        });
      }
      text(' ');
      if (s.chance >= 1 && setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39 && s.willpower >= 1) {
        text(' ');
        t.bond = true;
        text(' ');
        include('Success');
        t.forceun = true;
        html('<br><br>');
        if (s.naked !== true) {
          text(' ');
          if (s.descroll === 1) {
            text(
              'You manage to persuade the girl with a mix of skilled words and hot masculine dominance. She’s in on the roleplay and starts to undress until she stands completely naked in front of you, shivering from either arousal or nervousness.',
            );
          }
          text(' ');
          if (s.descroll === 2) {
            text('The girl nods, allowing herself to be persuaded that something not too bad awaits her. ');
            show(s.girlname, '$girlname');
            text(' removes all her clothes and looks up at you while shaking from nervousness.');
          }
          text(' ');
          if (s.descroll === 3) {
            text(
              "Some well-placed words and a physical reassurance that you're a good guy to trust is all it takes for her to remove her clothes. The girl's ",
            );
            if (s.body <= 2) {
              text('sweet, petite');
            }
            text(' body stands naked in front of you after a short moment.');
          }
          text(' ');
          if (s.descroll === 4) {
            text('You exclaim your command with such skill that ');
            show(s.girlname, '$girlname');
            text(
              ' has no other option than to remove her clothes – a scene that takes less than 15 seconds. You notice a small tremor running through her body, either from nervousness or sexual curiosity.',
            );
          }
          text(' ');
          if (s.descroll >= 5) {
            text('You sound confident enough for ');
            show(s.girlname, '$girlname');
            text(' to trust you');
            if (s.scarefactor >= 2) {
              text(', despite what the two of you have gone through together lately');
            } else {
              text(" and your manners reassure the girl that you'll not seriously hurt her");
              s.bondspecial1 = true;
            }
            html(
              '. <br><br>' +
                'She stands completely naked in front of you a moment later, with arms raised and legs wide apart, letting you inspect her well-shaped waist and wonderful breasts in all their glory before the session begins.',
            );
          }
          text(' ');
          s.getnaked = true;
          text(' ');
        } else {
          text(' ');
          show(s.girlname, '$girlname');
          text(' looks somewhat hesitant but readies herself for whatever you have planned. ');
        }
        text(' ');
        if (s.girlid === 54 && s.willpower >= 15) {
          html('<br><br><strong>Rhea:</strong> ');
          el('em', {}, () => {
            text(' ');
            if (s.descroll === 1) {
              text("I do not like your attitude but I trust you'll show me the way.");
            }
            text(' ');
            if (s.descroll === 2) {
              text('Oh… Why the harsh words? I understand, humiliation is something I deserve.');
            }
            text(' ');
            if (s.descroll === 3) {
              text('I… accept. I understand I must be totally humiliated to confront my inner demons.');
            }
            text(' ');
            if (s.descroll >= 4) {
              text("You speak like a lord of demons. I understand. I'll make myself ready.");
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
        s.pic = 58;
        text(' ');
        s.bondready = 1;
        text(' ');
        s.badaccept = true;
        text(' ');
        if (s.descroll <= 2 && s.likesadist <= 19) {
          s.likesadist += 1;
        }
        text(' ');
        if (s.descroll2 >= 4) {
          s.willpower -= 1;
        }
        text(' ');
      }
      text(' ');
      if (t.bday === true && setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 29) {
        html(
          '<br><br>' +
            ' The fact that you use this occasion to celebrate her birthday has instilled her with <strong>' +
            'Fear (+3)</strong>, lowered her <strong>WILLPOWER (-1)</strong>, <strong>Happiness (-7)</strong>' +
            ' and shattered her <strong>Affection (-5)</strong> toward you! ',
        );
        s.happiness -= 7;
        text(' ');
        s.afraid += 3;
        text(' ');
        s.willpower -= 1;
        text(' ');
        s.masterlove -= 5;
        text(' ');
        s.humiliation += 2;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.offcloth === 3) {
      text(' ');
      s.descroll = random(1, 6);
      text(' ');
      s.descroll2 = random(1, 2);
      text(' ');
      s.descroll3 = random(1, 6);
      text(' You approach ');
      show(s.girlname, '$girlname');
      html(' and give her a causal suggestion: <br><br>');
      el('em', {}, () => {
        text(' ');
        if (s.girlid === 54) {
          text(' ');
          if (s.descroll === 1) {
            text('Make yourself ready, Rhea. I shall take you downstairs and tie you up to the rack.');
          }
          text(' ');
          if (s.descroll === 2) {
            text(
              'You have committed sin and your body must be cleansed, Rhea. Make yourself ready. You know what awaits.',
            );
          }
          text(' ');
          if (s.descroll === 3) {
            text('I want you naked and ready downstairs. It is time to whip you free of all sin.');
          }
          text(' ');
          if (s.descroll === 4) {
            text('What do you say, Rhea? Time for another session in the dungeon?');
          }
          text(' ');
          if (s.descroll === 5) {
            text(
              "I think you're ready to become clean. Not from grime, but from the burden of being defiled. Make yourself ready. I'll bring the whip.",
            );
          }
          text(' ');
          if (s.descroll >= 6) {
            text(
              "I think we're both ready for another session down in the dungeon. Get undressed. I'll bring the straps and my whip.",
            );
          }
          text(' ');
        } else {
          text(' ');
          if (s.descroll === 1) {
            text('So, ');
            if (s.age <= 19) {
              text('young lady');
            } else {
              show(s.girlname, '$girlname');
            }
            text(
              ", I thought the two of us could honor the gods of pleasure by indulging ourselves in some kinky sex? I think you'd enjoy it.",
            );
          }
          text(' ');
          if (s.descroll === 2) {
            text("Why don’t we head to my brother's old training room and have some fun together. What do you say?");
          }
          text(' ');
          if (s.descroll === 3) {
            text(
              "I just can't get that cute little butt of yours out of my head. I want to slap it. Really hard. What do you say? I wanna tie you up. ",
            );
            if (s.naked === false) {
              text("Let's just make you naked first.");
            }
            text(' ');
          }
          text(' ');
          if (s.descroll === 4) {
            text('I want you inside the punishment room. Now. Any problem with that? ');
            if (s.naked === false) {
              text('Lose those panties and come with me.');
            }
            text(' (Smile)');
          }
          text(' ');
          if (s.descroll === 5) {
            text(
              "Hey girl, wanna play some master-slave games? You tied up, while I'll do all sorts of stuff with your ",
            );
            if (s.age <= 21) {
              text('young');
            } else {
              text('wonderful');
            }
            text(' body? ');
            if (s.masterage >= 40 && s.age <= 19 && setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39) {
              text('I know I could be your father and all that but… I wanna taste your youth in so many ways.');
            }
          }
          text(' ');
          if (s.descroll === 6) {
            text("I'd really like to play with that ");
            if (s.age <= 19) {
              text('young');
            } else {
              text('sexy');
            }
            text(' body of yours. Come with me, down to the dungeon, and let me tie you up.');
          }
          text(' ');
          if (t.bday === true) {
            text(" Also, I'm gonna make it so nice for you, now that it's your birthday and all. ");
          }
          text(' ');
        }
        text(' ');
      });
      html('<br><br>');
      if (s.chance >= 1 && s.willpower >= 5 && setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39) {
        text(' ');
        t.forceun = true;
        text(' ');
        s.bondready = 1;
        text(' ');
        s.badaccept = true;
        text(' ');
        s.getnaked = true;
        text(' ');
        t.mani = true;
        text(' ');
        include('Success');
        html('<br><br>');
        if (s.descroll2 === 1) {
          text('The girl responds with a slight tremor in her voice:');
        }
        text(' ');
        if (s.descroll2 === 2) {
          text('The girl doesn’t respond at first, but eventually folds and answers with a ');
          if (s.willpower <= 39 || s.girlid === 54) {
            text('shivering voice:');
          } else {
            text('voice full of irritation:');
          }
        }
        html('<br><br>');
        el('em', {}, () => {
          text(' ');
          if (s.girlid === 54) {
            text(' ');
            if (s.descroll === 1) {
              text("I… accept. You know what's best. I deserve to be punished.");
            }
            text(' ');
            if (s.descroll === 2) {
              text('That would be… fantastic, brother ');
              show(s.pcFirstName, '$pcFirstName');
              text(". If you believe I've committed sin.");
            }
            text(' ');
            if (s.descroll === 3) {
              text('Yes. Of course. I need to be cleansed.');
            }
            text(' ');
            if (s.descroll === 4) {
              text('I accept… Cleanse my filthy body from sin. Strike me hard, brother.');
            }
            text(' ');
            if (s.descroll >= 5) {
              text("If you… think it's God's will, of course, brother ");
              show(s.pcFirstName, '$pcFirstName');
              text('.');
            }
            text(' ');
          } else if (s.willpower <= 39) {
            text(' ');
            if (s.descroll === 1) {
              text("Oh. Well. Okay. We don’t wanna upset the gods. I'll… I'll do it. Just take it easy, okay?");
            }
            text(' ');
            if (s.descroll === 2) {
              text('The special room? Oh… That room? Do we have to? Well, okay. If you… say so, ');
              show(s.callname, '$callname');
              text('.');
            }
            text(' ');
            if (s.descroll === 3) {
              text('I… I don’t know… I… Well. Okay. But please go easy on me. ');
              if (s.scarefactor >= 2) {
                text('I know you can be a cruel man.');
              }
              text(' ');
            }
            text(' ');
            if (s.descroll === 4) {
              text("Eh… Ehm… No, I guess… Okay… I'll do as you say. Just don’t hurt me.");
            }
            text(' ');
            if (s.descroll === 5) {
              text("(Blushing) Ohh… I don’t know. I'm not really into games but… Okay. ");
              if (s.scarefactor >= 2) {
                text('But don’t make me upset, or hurt me again, please?');
              }
              text(' ');
            }
            text(' ');
            if (s.descroll >= 6) {
              text('Ehm… Okay. If you promise to be careful. ');
              if (s.scarefactor >= 2) {
                text('I know you can be a cruel man… I don’t want him in there. With me defenseless like that.');
              }
              text(' ');
            }
            text(' ');
            if (t.bday === true) {
              text(
                "Also, there's no need to… Make it special just for me… Okay. Kinda sounds… Scary when you say it like that.",
              );
            }
            text(' ');
          } else {
            text(' ');
            if (s.descroll === 1) {
              text(
                'Haha, you just wanna get inside my panties. Kinky style. Well, okay, but don’t try anything funny. ',
              );
              if (s.scarefactor >= 2) {
                text('I know you can be a real asshole.');
              }
              text(' ');
            }
            text(' ');
            if (s.descroll === 2) {
              text("What's so special about that? Well okay. You get one shot at making me impressed.");
            }
            text(' ');
            if (s.descroll === 3) {
              if (s.scarefactor >= 2) {
                text(
                  "How the fuck should I be able to trust you after all you've done. Well… Okay… I don’t know why I'm doing this. You must've drugged me or something.",
                );
              } else {
                text("Your voice… It's so special. I can't resist it. (Laughter). Okay. A quick one.");
              }
              text(' ');
            }
            text(' ');
            if (s.descroll === 4) {
              text("What's with the attitude? ");
              if (s.scarefactor >= 2) {
                text("You can't stop being an asshole?");
              }
              text(' Well, okay. Oh I don’t know why I just agreed to this.');
            }
            text(' ');
            if (s.descroll === 5) {
              text('I usually don’t like games but… Okay. Impress me. ');
              if (s.scarefactor >= 2) {
                text("Maybe this is what we need after all the shit you've done.");
              }
            }
            text(' ');
            if (s.descroll >= 6) {
              if (s.scarefactor >= 2) {
                text(
                  "Now you're saying please and asking nicely all of a sudden? (Laughs) I don’t know what it is but… Okay. I'll do it. ",
                );
              } else {
                text(
                  "You have a certain way… That smile. When asking a girl in a kind way. Alright. Let's do it. But one hour max, understood?",
                );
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
      if (s.chance <= 0 && s.willpower >= 5 && setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39) {
        text(' ');
        s.refuse2 = true;
        text(' ');
        t.mani = true;
        text(' ');
        include('Fail');
        html('<br><br>');
        if (s.descroll2 === 1) {
          text('The girl backs away, clearly upset about your suggestion. She responds after a couple of seconds:');
        }
        text(' ');
        if (s.descroll2 === 2) {
          text('Your words create a lingering feeling of awkwardness that immediately reveals ');
          show(s.girlnames, '$girlnames');
          text(' feelings about your suggestion. Her response doesn’t surprise you:');
        }
        html('<br><br>');
        el('em', {}, () => {
          text(' ');
          if (s.girlid === 54) {
            text(' ');
            if (s.descroll === 1) {
              text("I… think I've had enough punishment for now, brother ");
              show(s.pcFirstName, '$pcFirstName');
              text('.');
            }
            text(' ');
            if (s.descroll === 2) {
              text("No, I don't think my body's ripe for another cleansing.");
            }
            text(' ');
            if (s.descroll === 3) {
              text("Have I committed sin? I think not. I believe you're asking me out of false pretenses. ");
            }
            text(' ');
            if (s.descroll === 4) {
              text(
                "No, I am not ready. I know you're my guide but I'm still contemplating over the last whipping you gave me.",
              );
            }
            text(' ');
            if (s.descroll >= 5) {
              text("I don't think it's the Lord's will, brother ");
              show(s.pcFirstName, '$pcFirstName');
              text('.');
            }
            text(' ');
          } else if (s.willpower <= 39) {
            text(' ');
            if (s.descroll === 1) {
              text('I.. I don’t think so. The gods are probably happy anyway.');
            }
            text(' ');
            if (s.descroll === 2) {
              text("Eh… No, please. I'm not going in there.");
            }
            text(' ');
            if (s.descroll === 3) {
              text(
                "Well… That's… That's not gonna happen. I hope you can respect that. I'm feeling a bit sick to be honest.",
              );
            }
            text(' ');
            if (s.descroll === 4) {
              if (s.scarefactor >= 2) {
                text('Please… Why do you have to be so cruel? No. I will not go there.');
              } else {
                text('No please. I don’t wanna go there. I have other stuff to do right now.');
              }
              text(' ');
            }
            text(' ');
            if (s.descroll === 5) {
              if (s.scarefactor >= 2) {
                text('You sound… Really disgusting speaking like that. Please. No. Okay?');
              } else {
                text('That… Sounds really disgusting. No. I will not agree to that. Please. ');
              }
              text(' ');
            }
            text(' ');
            if (s.descroll >= 6) {
              text('No please, don’t do that to me. I beg you.');
            }
            text(' ');
          } else {
            text(' ');
            if (s.descroll === 1) {
              text("(Laughs) No. That's not gonna happen.");
            }
            text(' ');
            if (s.descroll === 2) {
              if (s.scarefactor >= 2) {
                text(
                  "Yeah, sure, if I'm the one tying you up. I'm not gonna let you touch me, okay? I'm still mad at you.",
                );
              } else {
                text('Don’t think so.');
              }
              text(' ');
            }
            text(' ');
            if (s.descroll === 3) {
              if (s.scarefactor >= 2) {
                text('Nah, I don’t mingle with assholes. I have chores to do, okay?');
              } else {
                text("You're not gonna tie me up, okay? Not today. Not tomorrow. Understood?");
              }
              text(' ');
            }
            text(' ');
            if (s.descroll === 4) {
              if (s.scarefactor >= 2) {
                text('Lose that attitude. You just made yourself an even bigger asshole.');
              } else {
                text('Ehm. No. And skip that attitude, okay.');
              }
              text(' ');
            }
            text(' ');
            if (s.descroll === 5) {
              text('Ehm, no. That just sounds lame.');
            }
            text(' ');
            if (s.descroll >= 6) {
              text('Not interested, okay?');
            }
            text(' ');
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (s.willpower <= 4 || setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) >= 40) {
        text(' ');
        s.bondready = 1;
        text(' ');
        s.getnaked = true;
        text(' ');
        t.forceun = true;
        text(' ');
        if (s.descroll2 === 1) {
          text('The girl takes a step toward you, lowers her gaze, and responds adamantly:');
        }
        text(' ');
        if (s.descroll2 === 2) {
          text('The girl responds in a submissive way:');
        }
        html('<br><br>');
        el('em', {}, () => {
          text(' ');
          if (s.girlid === 54) {
            text(' ');
            if (s.descroll === 1) {
              text('(Shivering voice) I am ready, brother ');
              show(s.pcFirstName, '$pcFirstName');
              text('. I will stretch my ass out and be a good girl, taking the punishment I deserve.');
            }
            text(' ');
            if (s.descroll === 2) {
              text('I know I deserve it, Sir. I am ready. ');
            }
            text(' ');
            if (s.descroll === 3) {
              text('Of… course, brother ');
              show(s.pcFirstName, '$pcFirstName');
              text('. I am ready. Make sure I feel it.');
            }
            text(' ');
            if (s.descroll === 4) {
              text('I understand. My body needs to be cleansed.');
            }
            text(' ');
            if (s.descroll >= 5) {
              text('I am ready, brother ');
              show(s.pcFirstName, '$pcFirstName');
              text('. My flesh deserves it.');
            }
            text(' ');
          } else {
            text(' ');
            if (s.descroll === 1) {
              text('Of course. We should do that. Don’t wanna anger the Gods, ');
              show(s.callname, '$callname');
              text('.');
            }
            text(' ');
            if (s.descroll === 2) {
              text('Of course, lead the way, ');
              show(s.callname, '$callname');
              text('.');
            }
            text(' ');
            if (s.descroll === 3) {
              text('You can… Tie me up whenever you want, ');
              show(s.callname, '$callname');
              text(". I'm ready.");
            }
            text(' ');
            if (s.descroll === 4) {
              text('No problems at all, ');
              show(s.callname, '$callname');
              text('. ');
              if (s.naked === false) {
                text("I'll get my little ass naked and ready.");
              }
            }
            text(' ');
            if (s.descroll === 5) {
              text('Oh… I love… When you play with me, ');
              show(s.callname, '$callname');
              text('. Ready when you are.');
            }
            text(' ');
            if (s.descroll >= 6) {
              text('Of course, ');
              show(s.callname, '$callname');
              text(". I'm ready to serve you.");
            }
            text(' ');
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.bondage === 0 && s.bondready >= 1) {
      html('<br><br>');
      if (s.nightblock >= 1) {
        el('div', { class: 'blink_me' }, () => {
          el('strong', {}, () => {
            el('em', {}, () => {
              show(s.girlnames, '$girlnames');
              text(' butt plug has been removed!');
            });
          });
        });
        if (s.nightblock === 1) {
          s.ownaplug1 += 1;
        }
        if (s.nightblock === 2) {
          s.ownaplug2 += 1;
        }
        if (s.nightblock === 3) {
          s.ownaplug3 += 1;
        }
        if (s.nightblock === 4) {
          s.ownaplug4 += 1;
        }
        s.nightblock = 0;
        s.take = 1;
        html('<br>');
      }
      text(' What device do you want use for this session? ');
      if (s.tempstamina <= 1) {
        s.tempstamina = 2;
      }
      text(' ');
    }
    text('  ');
  }
  text('  ');
  if (s.action === 1) {
    text('  ');
    s.pic = 59;
    text(' ');
    if (s.willpower <= 5 && setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39) {
      text(' ');
      if (s.descroll === 1) {
        text('The obedient girl accepts her fate with a noticeable tremor and holds out her arms toward you. ');
      }
      text(' ');
      if (s.descroll === 2) {
        text('The girl seems to accept your command and moves over to the rack, shivering from nervousness. ');
      }
      text(' ');
      if (s.descroll === 3) {
        text('Your obedient slave stretches her arms out toward you, making it easier for you to tie her up. ');
      }
      text(' ');
      if (s.descroll === 4) {
        text(
          'The girl gives you an obedient nod and walks over to the rack. She stretches her arms out and looks at you with a nervous gaze.',
        );
      }
      text(' ');
      if (s.descroll === 5) {
        text('Your obedient ');
        show(t.callit, '_callit');
        text(' walks over to the rack with trembling legs and turns toward you with outstretched arms.');
      }
      html('<br><br>');
      if (s.descroll2 === 1) {
        text(
          "After tying her wrists really tight and pulling the rope through the rack's top, she's now standing with her arms pointing up, making her body totally defenseless and available.",
        );
      }
      text(' ');
      if (s.descroll2 === 2) {
        text('The girl lets out a moan when you tie her arms and fix the rope really tight over the top wooden beam. ');
      }
      text(' ');
      if (s.descroll2 === 3) {
        text('After tying the straps to the top beam, ');
        show(s.girlnames, '$girlnames');
        text(' left totally defenseless, allowing you to freely indulge yourself in her ');
        if (s.age <= 19) {
          text('teenage');
        } else {
          text('naked');
        }
        text(' body in any way you wish.');
      }
      text(' ');
      if (s.descroll2 === 4) {
        text('You continue by tying her arms before letting the rope run over the top wooden beam. ');
        show(s.girlname, '$girlname');
        text(
          ' clamps her head between her arms with surprising force as you pull the end of the rope a bit too fast – causing a loud smack to echo out in the room. ',
        );
      }
      text(' ');
      if (s.descroll2 === 5) {
        text(
          "The girl lets out a shriek when you tie her arms really hard and raise them up toward the top beam. She's now standing totally defenseless and ready to please you with her body.",
        );
      }
      text(' ');
    }
    text(' ');
    if (s.willpower >= 5 && s.willpower <= 24 && setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39) {
      text(' ');
      if (s.badaccept === true) {
        text(' ');
        show(s.girlname, '$girlname');
        text(' moves over to the rack, trembling nervously, and places herself below the top beam.  ');
      } else {
        text(' ');
        show(s.girlname, '$girlname');
        text(
          " moves over to the rack, trembling nervously. Her eyes are pleading for you to take it easy but she understands that she's now completely at your mercy, for an unknown amount of time. ",
        );
      }
      html('<br><br>');
      if (s.descroll2 === 1) {
        text(
          "After tying her wrists really tight, and pulling the rope through the rack's top, she's finally standing with her arms pointing up, making her body totally defenseless and ready.",
        );
      }
      text(' ');
      if (s.descroll2 === 2) {
        text(
          'The girl lets out a moan of nervousness when you tie her arms and fix the rope really tight over the top wooden beam. ',
        );
      }
      text(' ');
      if (s.descroll2 === 3) {
        text(
          "She's breathing heavily from nervousness and you notice a small tremor going through her body when you tie her and pull her arms up. She's left totally defenseless and you're now free to indulge yourself in her ",
        );
        if (s.age <= 19) {
          text('teenage');
        } else {
          text('naked');
        }
        text(' body in any way you wish.');
      }
      text(' ');
      if (s.descroll2 === 4) {
        text('You continue by tying her arms before letting the rope run over the top wooden beam. ');
        show(s.girlname, '$girlname');
        text(
          ' clamps her head between her arms with surprising force as you pull the end of the rope a bit too fast – causing a loud smack to echo out in the room. ',
        );
      }
      text(' ');
      if (s.descroll2 === 5) {
        text(
          "The girl lets out a small shriek when you tie her arms really hard and raise them up toward the top beam. She's now standing totally defenseless and ready to please you with her body.",
        );
      }
      text(' ');
      if (s.willpower >= 20 && s.skillroll <= 30) {
        s.willpower -= 1;
      }
      text(' ');
      s.masterlove -= 3;
      text(' ');
      s.arousal -= 2;
      text(' ');
      s.happiness -= 2;
      text(' ');
      s.scarefactor += 1;
      text(' ');
    }
    text(' ');
    if (s.willpower >= 25 && s.willpower <= 39 && setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39) {
      text(' ');
      if (s.badaccept === true) {
        text(' ');
        show(s.girlname, '$girlname');
        text(
          " glares at you one last time, either from fear, regret, or a nervous arousal, before stretching her arms out, signaling that you're allowed to take control over her body. ",
        );
      } else {
        text(' ');
        show(s.girlname, '$girlname');
        text(
          " hesitates, forcing you to push her firmly against the wooden rack and place her in position. The girl needs a light slap over her butt before accepting that you'll be the one controlling her fate from now on. ",
        );
      }
      html('<br><br>');
      if (s.descroll2 === 1) {
        text(
          "After tying her wrists really tight and pulling the rope through the rack's top, she's finally standing with her arms pointing up, making her body totally defenseless and ready.",
        );
      }
      text(' ');
      if (s.descroll2 === 2) {
        text('The girl lets out a moan when you tie her arms and fix the rope really tight over the top wooden beam. ');
      }
      text(' ');
      if (s.descroll2 === 3) {
        text(
          "She's breathing heavily from nervousness and you notice a small tremor going through her body when you tie her and pull her arms up. She's left totally defenseless and you're now free to indulge yourself in her ",
        );
        if (s.age <= 19) {
          text('teenage');
        } else {
          text('naked');
        }
        text(' body in any way you wish.');
      }
      text(' ');
      if (s.descroll2 === 4) {
        text('You continue by tying her arms before letting the rope run over the top wooden beam. ');
        show(s.girlname, '$girlname');
        text(
          ' clamps her head between her arms with surprising force as you pull the end of the rope a bit too fast – causing a loud smack to echo out in the room. ',
        );
      }
      text(' ');
      if (s.descroll2 === 5) {
        text(
          "The girl moans when you tie her arms really hard and raise them up toward the top beam. She's now standing totally defenseless and ready to please you with her body.",
        );
      }
      text(' ');
      if (s.willpower >= 35 && s.skillroll <= 30) {
        s.willpower -= 1;
      }
      text(' ');
      s.masterlove -= 3;
      text(' ');
      s.arousal -= 2;
      text(' ');
      s.happiness -= 2;
      text(' ');
      s.scarefactor += 1;
      text(' ');
    }
    text(' ');
    if (s.willpower >= 40 && setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39) {
      text(' ');
      if (s.badaccept === true) {
        text(' ');
        show(s.girlname, '$girlname');
        text(' glares cockily at you one more time before placing herself in position underneath the wooden beam. ');
      } else {
        text(' You have to command ');
        show(s.girlname, '$girlname');
        text(
          ' toward the wooden rack and push her firmly into position. She finally succumbs, moaning in either disgrace or a sudden jolt of arousal.  ',
        );
      }
      html('<br><br>');
      if (s.descroll2 === 1) {
        text(
          "After tying her wrists really tight and pulling the rope through the rack's top, she's finally standing with her arms pointing up, making her body totally defenseless and ready.",
        );
      }
      text(' ');
      if (s.descroll2 === 2) {
        text(
          'The girl lets out a surprisingly loud shriek when you tie her arms and fix the rope really tight over the top wooden beam. ',
        );
      }
      text(' ');
      if (s.descroll2 === 3) {
        text(
          "She's breathing heavily from nervousness and you notice a small tremor going through her body when you tie her and pull her arms up. She's left totally defenseless and you're now free to indulge yourself in her ",
        );
        if (s.age <= 19) {
          text('teenage');
        } else {
          text('naked');
        }
        text(' body in any way you wish.');
      }
      text(' ');
      if (s.descroll2 === 4) {
        text('You continue by tying her arms before letting the rope run over the top wooden beam. ');
        show(s.girlname, '$girlname');
        text(
          ' clamps her head between her arms with surprising force as you pull the end of the rope a bit too fast – causing a loud smack to echo out in the room. ',
        );
      }
      text(' ');
      if (s.descroll2 === 5) {
        text(
          "The girl lets out a small sob when you tie her arms really hard and raise them up toward the top beam. She's now standing totally defenseless and ready to please you with her body.",
        );
      }
      text(' ');
      if (s.willpower >= 50 && s.skillroll <= 30) {
        s.willpower -= 1;
      }
      text(' ');
      s.masterlove -= 3;
      text(' ');
      s.arousal -= 2;
      text(' ');
      s.happiness -= 2;
      text(' ');
      s.scarefactor += 1;
      text(' ');
    }
    text(' ');
    if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) >= 40) {
      text(' ');
      if (s.descroll === 1) {
        text(
          "The girl doesn't resist - on the contrary, she's holding her arms up toward you, making it easier for you to tie her to the rack. She's trembling from excitement and sticks her ",
        );
        if (s.body <= 2) {
          text('little');
        }
        if (s.body === 3) {
          text('delightful');
        }
        text(' ass out like a good girl, signaling that you can use her in any way you want.');
      }
      text(' ');
      if (s.descroll === 2) {
        text(
          "The girl lets you push her toward the rack without any resistance or complaint. In fact, you can even feel her shiver from excitement and arousal. Reaching the spot, she's holding her arms up toward you and smiles.",
        );
      }
      text(' ');
      if (s.descroll === 3) {
        text(
          "The girl gives you a suggestive look when she realizes she'll be tormented by her master. She moves herself toward you and is easily pushed to the spot below the top beam.",
        );
      }
      text(' ');
      if (s.descroll === 4) {
        text(
          "You have no problem pushing the girl toward the frightful rack next to the fireplace. It's obvious that she loves getting whipped and tormented by a master and that she's looking forward to your next move.",
        );
      }
      text(' ');
      if (s.descroll === 5) {
        text(
          'After your declaration, the girl gives out an aroused moan and starts to wiggle her body suggestively when you push her toward the rack. There, she holds out her arms, ready for you to play with her body in any way you want.',
        );
      }
      html('<br><br>');
      if (s.descroll2 === 1) {
        text('You pull her upward after tying her wrists and ready her body for the forthcoming session.');
      }
      text(' ');
      if (s.descroll2 === 2) {
        text(
          ' You then begin to tie her wrists really hard and run the rope over the top beam. Her arms go upward with great speed as you pull, causing her to scream out in pain as it stretches her body to its limit.',
        );
      }
      text(' ');
      if (s.descroll2 === 3) {
        text(
          'While speaking to your slave in a degrading and dominating way, you begin to tie her wrists really hard and secure your rope over the top beam. You then stretch ',
        );
        show(s.girlnames, '$girlnames');
        text(' body upward and leave her hanging totally defenseless.');
      }
      text(' ');
      if (s.descroll2 === 4) {
        text(
          'You continue by tying her wrists tightly together before stretching her body upward with the rope, making it ready for your perverted fantasies.',
        );
      }
      text(' ');
      if (s.descroll2 === 5) {
        text(
          "After tying the girl's wrists together, you pull her upward toward the ceiling. Her body is now ready for whatever you had in mind.",
        );
      }
      text(' ');
      s.arousal += 1;
      text(' ');
      if (s.arousal <= 0) {
        s.arousal = 1;
      }
      text(' ');
      if (s.descroll2 === 3 && s.event1 === true) {
        html('<br><br>');
        if (s.descroll === 1) {
          html('<strong>You:</strong> ');
          el('em', {}, () => {
            text('Are you ready for your punishment, ');
            show(s.girlname, '$girlname');
            text("? You've been a really bad ");
            if (s.body === 1) {
              text('little');
            }
            text(' girl…');
          });
        }
        text(' ');
        if (s.descroll === 2) {
          html(
            '<strong>You:</strong> <em>' +
              "Aww, my cute, little slave... This will hurt, but you've deserved it! Are you ready?</em>",
          );
        }
        text(' ');
        if (s.descroll === 3) {
          html(
            '<strong>You:</strong> <em>' +
              "You're mine tonight. I'm gonna treat you like the cock-slave you are. I'm, gonna make you scream!</em>",
          );
        }
        text(' ');
        if (s.descroll === 4) {
          html('<strong>You:</strong> ');
          el('em', {}, () => {
            text("Your body is mine tonight. I promise you, this'll hurt. ");
            if (s.body <= 2) {
              text("And I won't give you slack because of your age. I'll treat you like an adult.");
            }
          });
        }
        text(' ');
        if (s.descroll === 5) {
          html(
            '<strong>You:</strong> <em>' +
              "If you're good and beg for it, I'll let you taste my cum tonight. But first, I'm gonna punish you. Make yourself ready.</em>",
          );
        }
        text(' ');
      }
      text(' ');
    }
    text('  ');
  }
  text(' ');
  if (s.action === 3) {
    text(' ');
    s.descroll = random(1, 5);
    text(' ');
    s.descroll2 = random(1, 5);
    text(' ');
    s.pic = 60;
    text('  ');
    if (s.willpower <= 4 && setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39) {
      text(' ');
      if (s.descroll === 1) {
        show(s.girlname, '$girlname');
        html(
          " looks at you with terrified eyes. The girl's broken mind instantly obeys her master's command, however, and she moves over to the stool without any objections and climbs on top of it. She hesitates a bit, while carefully stroking the top of the massive dildos with her pussy-lips and anus, before sliding them inside her, not stopping until the vaginal shaft hits the cervix and her anal cavity is fully penetrated.<br>" +
            '<br> A loud, shivering gasp tells you she’s experiencing severe discomfort, but ',
        );
        show(s.girlname, '$girlname');
        text(' doesn’t protest or resist her disgraceful treatment.');
      }
      text(' ');
      if (s.descroll === 2) {
        html(
          'The girl looks at you with blank, terrified eyes. What she says doesn’t reflect her body language at all, but confirms that she’s sexually broken and totally under your domination: <br>' +
            '<br>',
        );
        if (s.descroll2 === 1) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text('My ass and pussy are yours to do with as you please, ');
            show(s.callname, '$callname');
            text("… I'm ready. Let me just catch my breath.");
          });
        }
        text(' ');
        if (s.descroll2 === 2) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text("If it's your wish, ");
            show(s.callname, '$callname');
            text(". My body is… my body's only purpose is to please you.");
          });
        }
        text(' ');
        if (s.descroll2 === 3) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text('I… I… hope… I hope that you’ll enjoy my screams, ');
            show(s.callname, '$callname');
            text('.');
          });
        }
        text(' ');
        if (s.descroll2 === 4) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>Alright, of course master.</em>');
        }
        text(' ');
        if (s.descroll2 === 5) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text('If that is your wish. I will let… I will let the dildos penetrate me. ');
            if (s.body === 1) {
              text('I just hope… I just hope my young body will be able to handle them.');
            }
          });
        }
        html(
          '<br><br>' +
            " The girl then climbs on top of the chair assisted by your firm guidance, and begins to slide the two shafts into her body openings. She lets out a gasp when the expanding sensation overwhelms her, and she moans from pain and discomfort when the two dildos continue tunneling inside her until she's sitting all the way down on the seat of the stool. ",
        );
      }
      text(' ');
      if (s.descroll === 3) {
        text('What follows is an exhibition of your sadistic domination over poor ');
        show(s.girlname, '$girlname');
        text(
          '. The girl tries her best by obeying you and let the dildos slide into her cavities after climbing on top of the stool. The terrible sensation of getting expanded both vaginally and anally overwhelms her several times, making the girl cry and moan from discomfort and pain. The difficult journey down along the massive shafts comes to an end after a lengthy, excruciating moment and the girl can then finally rest her ',
        );
        if (s.body <= 2) {
          text('little');
        }
        text(' ass on the seat of the stool.');
      }
      text(' ');
      if (s.descroll === 4) {
        text(
          "The girl tries her best to show you that she’s a good slave for her master, first by climbing on top of the chair, and then by letting herself get forced down over the massive wooden shafts by your hands. She cannot hide her pain when they penetrate her simultaneously, however, and cries out in agony as the sensation of vaginal and anal expansion becomes too overwhelming. After an excruciating moment, her perineum lands with a wet sound on the stool's seat.",
        );
      }
      text(' ');
      if (s.descroll === 5) {
        text(
          'Your girl is an obedient slave - she places herself above the two wooden shafts and let them slowly slide into her ',
        );
        if (s.body <= 2) {
          text('tiny');
        }
        html(
          ' anus and vagina. She lets out a few sobs of discomfort and you notice how her eyes are twitching in pain - but the girl manages to bury the two dildos all the way inside her without hesitation.<br>' +
            '<br>',
        );
        show(s.girlname, '$girlname');
        text(
          ' then sits still on the seat of the stool, almost meditating with her closed eyes, waiting for your next move.',
        );
      }
      html('<br><br>');
      if (s.descroll2 === 1) {
        text('You then bind the girl’s feet and arms to the stool, making her unable to move.');
      }
      text(' ');
      if (s.descroll2 === 2) {
        text(
          'After stroking her trembling chin in a dominant way, you yank down her arms and bind them firmly against the stool. She is now unable to get away from the two dildos, as well as her degrading position.',
        );
      }
      text(' ');
      if (s.descroll2 === 3) {
        text(
          'You continue by strapping her feet really tight around the legs of the stool. You do the same to her arms, making the girl totally unable to move away from her painful position.',
        );
      }
      text(' ');
      if (s.descroll2 === 4) {
        text(
          "You continue by tying her arms and feet with painfully tight leather straps, making sure that she can't move away and that the two rods are totally inside her all the time.",
        );
      }
      text(' ');
      if (s.descroll2 === 5) {
        text(
          "After holding her head in a dominant way, you tie her arms and feet really hard against the stool, making sure she can't move away even an inch from the painful rods.",
        );
      }
      text(' ');
      if (s.tempsadist === false) {
        text(' ');
        s.arousal -= 2;
        text(' ');
        s.health -= 1;
        text(' ');
        s.masterlove -= 8;
        text(' ');
        s.happiness -= 12;
        text(' ');
      }
      text(' ');
      s.analwear += 10;
      text(' ');
      s.pussywear += 10;
      text(' ');
      if (s.analxp <= 5) {
        s.analxp += 1;
      }
      text(' ');
      if (s.analxp <= 10) {
        s.analwear += 3;
      }
      text(' ');
      s.willpower -= 1;
      text(' ');
      s.masterlove -= 2;
      text(' ');
      s.tied = true;
      text(' ');
      s.arousal -= 1;
      text(' ');
      s.scarefactor += 1;
      text(' ');
    }
    text(' ');
    if (s.willpower >= 5 && s.willpower <= 24 && setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39) {
      text(' ');
      if (s.descroll === 1) {
        text(
          'As the girl realizes her coming fate, she starts to yelp and plead, hoping that her master will rethink his current action. This forces you to physically having to shove ',
        );
        show(s.girlname, '$girlname');
        html(
          ' to the chair, and force her down over the two wooden shafts. <br><br>' +
            "She frantically wiggles her ass from side to side, trying to get away from them, but the dildos begin to slide into the girl's cavities after you push her down, slowly but steadily.<br>" +
            '<br>',
        );
        show(s.girlnames, '$girlnames');
        text(
          " journey along the two rods doesn’t stop until the wet sound of her perineum hitting the stool's seat joins her fruitless moans.",
        );
      }
      text(' ');
      if (s.descroll === 2) {
        text(
          'At first, the girl refuses, shaking her head and trying to plead with you, but after threatening her with an even worse fate if she doesn’t comply, ',
        );
        show(s.girlname, '$girlname');
        html(
          ' finally moves herself over to the terrible stool. She takes a good look at it before bursting out in uncontrollable shivers and sobs, resulting in that you have to force her down on the two rods by lifting her up and placing her butt right above them.<br>' +
            '<br>' +
            ' After a painful and extended penetration, you finally get her perineum all the way down to the bottom of the stool – where she settles herself in an unnatural arched position. ',
        );
        s.willpower -= 1;
      }
      text(' ');
      if (s.descroll === 3) {
        html(
          'The girl is reluctant and tries to resist you when you grab her wrists and start to pull her toward the stool. Her weak mind makes it an easy task, though, and after grabbing the girl’s waist, you manage to lift her up above the two wooden shafts and slide them into her openings. <br>' +
            '<br>When ',
        );
        show(s.girlname, '$girlname');
        text(
          " tries to grasp the sensation of the unavoidable double penetration, she lets out a moaning cry that tells you she's battling a mix of emotions, pain and disgrace. The girl trembles violently when the shafts finally bury themselves all the way inside her body.",
        );
      }
      text(' ');
      if (s.descroll === 4) {
        text('The girl refuses at first, but after you give her a dominant push toward the stool, ');
        show(s.girlnames, '$girlnames');
        text(
          " willpower breaks down and she becomes more compliant. She makes a half-hearted effort to sit down on the shafts - but it's only after some help from her master that the girl becomes totally penetrated by the large dildos. ",
        );
      }
      text(' ');
      if (s.descroll === 5) {
        show(s.girlname, '$girlname');
        html(
          " refuses, forcing you to resort to physical means by grabbing her and dragging the pleading girl toward the stool. She tries to get away from you by kicking her legs and throwing her head back and forth in a short but fierce display of panic. Her body surrenders to your physical superiority after a few seconds, however, and you're able to start sliding her down on the two shafts. <br>" +
            '<br>' +
            'She gives out scream of pain and tries to resist you again, but finally realizes that there is no escape from her terrible punishment. She turns motionless as the dildos fully penetrate her anus and vagina, except a sighing twitch when her perineum feels the cold seat of the stool. ',
        );
        s.willpower -= 1;
        text(' ');
      }
      text(' ');
      if (s.descroll <= 3) {
        html('<br><br>');
        s.descroll4 = random(1, 4);
        el('b', {}, () => {
          show(s.girlname, '$girlname');
          text(': ');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (s.descroll4 === 1) {
            text('Owww… Nooo! Please… What are you doing?');
          }
          text(' ');
          if (s.descroll4 === 2) {
            text("I can't take this! Pleeeease! Let me go!");
          }
          text(' ');
          if (s.descroll4 === 3) {
            text("They're too big! It hurts! Please, why are you doing this?");
          }
          text(' ');
          if (s.descroll4 === 4) {
            text("I beg you! I can't take this! Please, let me take them out!");
          }
          text(' ');
        });
        text(' ');
      }
      html('<br><br>');
      if (s.descroll2 === 1) {
        text('You then bind the girl’s feet and arms to the stool, making her unable to move.');
      }
      text(' ');
      if (s.descroll2 === 2) {
        text(
          'After stroking her trembling chin in a dominant way, you yank down her arms and bind them firmly against the stool. She is now unable to get away from the two dildos, as well as her degrading position.',
        );
      }
      text(' ');
      if (s.descroll2 === 3) {
        text(
          'You continue by strapping her feet really tight around the legs of the stool. You do the same to her arms, making the girl totally unable to move away from her painful position.',
        );
      }
      text(' ');
      if (s.descroll2 === 4) {
        text(
          "You continue by tying her arms and feet with painfully tight leather straps, making sure that she can't move away and that the two rods are totally inside her all the time.",
        );
      }
      text(' ');
      if (s.descroll2 === 5) {
        text(
          "After holding her head in a dominant way, you tie her arms and feet really hard against the stool, making sure she can't move away even an inch from the painful rods.",
        );
      }
      text(' ');
      if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39) {
        s.scarefactor += 3;
      }
      text(' ');
      if (s.tempsadist === false) {
        text(' ');
        s.arousal -= 3;
        text(' ');
        s.health -= 1;
        text(' ');
        s.masterlove -= 15;
        text(' ');
        s.happiness -= 12;
        text(' ');
        s.scarefactor += 2;
        text(' ');
      }
      text(' ');
      s.analwear += 10;
      text(' ');
      s.pussywear += 10;
      text(' ');
      if (s.willpower >= 20 && s.skillroll <= 30) {
        s.willpower -= 1;
      }
      text(' ');
      if (s.analxp <= 5) {
        s.analxp += 1;
      }
      text(' ');
      if (s.analxp <= 10) {
        s.analwear += 3;
      }
      text(' ');
      s.tempstamina -= 1;
      text(' ');
    }
    text(' ');
    if (s.willpower >= 25 && setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39) {
      text(' ');
      if (s.badaccept === true) {
        text('  ');
        if (s.descroll === 1) {
          text(
            'The girl surprises you when she accepts to be put on the stool. You notice a small tremble of nervousness when she moves over the two rubber shafts and slowly starts inserting them in her anus and vagina.',
          );
        }
        text(' ');
        if (s.descroll === 2) {
          text(
            "Your skilled words and promises of a painless experience manage to persuade the girl to place herself on the worst possible instrument you have in this room. She moves toward the chair and doesn't resist when you firmly guide her down onto the two wooden shafts. The girl lets out a gasp when they bury themselves deep inside her womb and intestines, but she avoids freaking out and you're able to feel how her perineum hits the seat of the stool.",
          );
        }
        text(' ');
        if (s.descroll === 3) {
          text(
            "The girl's obviously nervous, but you've managed to persuade her and she moves toward the stool with full compliance ",
          );
          if (s.willpower >= 30) {
            text("- even if her pride tries to summon the illusion that she's in control");
          }
          text(
            '. You force her down gently onto the rubber shafts and let them slide deep inside her shivering body. She lets out a loud gasp when her butt finally touches the seat of the stool.',
          );
        }
        text(' ');
        if (s.descroll === 4) {
          text(
            "You manage to twist the girl's mind by promising her lighter chores if she just places herself on the stool. She allows you to lift her above the massive shafts, with reluctant compliance, and only shivers when she feels how they penetrate and bury themselves deep inside her trembling body.",
          );
        }
        text(' ');
        if (s.descroll === 5) {
          text("Your skilled words manage to persuade the girl, even though she's stiff and nervous. You move ");
          show(s.girlname, '$girlname');
          text(
            ' toward the frightening stool, take a firm hold around her waist and force her down over the shafts. She trembles and starts panting violently as they slide deeper and deeper inside her body, before finally burying themselves at the bottom of her anal and vaginal cavities.',
          );
        }
        s.descroll3 = random(1, 5);
        html('<br><br>');
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (s.willpower <= 39) {
            text(' ');
            if (s.descroll3 === 1) {
              text('Now be really careful, okay?');
            }
            text(' ');
            if (s.descroll3 === 2) {
              text('Ow… Ow… Ow… This doesn’t feel natural.');
            }
            text(' ');
            if (s.descroll3 === 3) {
              text('Oooh… Fuck… ');
              if (s.age <= 19) {
                text("I'm too tight for this…");
              }
            }
            text(' ');
            if (s.descroll3 === 4) {
              text('Shit… This feels… Strange…');
            }
            text(' ');
            if (s.descroll3 === 5) {
              text('Ouch… Okay, be really careful.');
            }
            text(' ');
          } else {
            text(' ');
            if (s.descroll3 === 1) {
              text('Ouch! Fuck. Now take it easy, understood?');
            }
            text(' ');
            if (s.descroll3 === 2) {
              text('This will be just a short session, okay? I feel I need to pee already, so ten minutes. No more.');
            }
            text(' ');
            if (s.descroll3 === 3) {
              text('Ooow… I don’t know why I agreed to do this. Now be really fucking careful, okay?');
            }
            text(' ');
            if (s.descroll3 === 4) {
              text('This is… Insane… Just do what you have to do, okay?');
            }
            text(' ');
            if (s.descroll3 === 5) {
              text('Fuuuuck… This feels… Strange.');
            }
            text(' ');
          }
          text(' ');
        });
        html('<br><br>');
        if (s.descroll2 === 1) {
          text(
            'You then tie her arms and legs really hard, making her unable to move or get away from the orifice expanding dildos.',
          );
        }
        text(' ');
        if (s.descroll2 === 2) {
          text(
            "After holding her firmly in place for a minute or two, all the way down, you start tying her up; ankles against the legs of the stool and arms spread out, wrapped tightly on the chair's handles.",
          );
        }
        text(' ');
        if (s.descroll2 === 3) {
          text(
            'You continue by tying her up really hard against the chair, leaving her unable to get away from the hole-expanding, painful shafts.',
          );
        }
        text(' ');
        if (s.descroll2 === 4) {
          text(
            "You notice how she tries to relax herself after about a minute, while trying to ignore the fact that you're tying her up. You leave the girl in an exposed position, with arms and legs tightly secured against the sides of the chair.",
          );
        }
        text(' ');
        if (s.descroll2 === 5) {
          text(
            "You begin to tie her up after less than 30 seconds, while caressing her shivering legs and squeezing her waist downward. She's a bit uneasy about becoming totally defenseless like this, but there's nothing she can do about it now.",
          );
        }
        text(' ');
        s.analwear += 7;
        text(' ');
        s.pussywear += 7;
        text(' ');
        if (s.analxp <= 5) {
          s.analxp += 1;
        }
        text(' ');
        if (s.analxp <= 10) {
          s.analwear += 3;
        }
        text(' ');
      } else {
        text('  ');
        if (s.descroll === 1) {
          text(
            "The girl refuses to participate in your sexual fantasy and resists you with all her strength. You're forced to grab her naked body and pull it toward the stool, with arms and legs flailing violently.",
          );
        }
        text(' ');
        if (s.descroll === 2) {
          text(
            "The girl tries to break free from your agonizing grasp as you pull her toward the horrifying chair that'll be her home for an unforeseeable amount of time. ",
          );
        }
        text(' ');
        if (s.descroll === 3) {
          text(
            'The girl shakes her head and backs away, forcing you to resort to another bout of violence by grabbing the ',
          );
          if (s.age <= 18) {
            text('young');
          }
          text(" girl around the waist and carry her toward the looming rods that's waiting to penetrate her.");
        }
        text(' ');
        if (s.descroll === 4) {
          text(
            "The girl fights you with all her might as you push, shove, and force her toward her horrible destiny that looms like a devil's tongue in the corner of your bondage room.",
          );
        }
        text(' ');
        if (s.descroll === 5) {
          show(s.girlname, '$girlname');
          text(
            " starts to scream when she understands what's about to happen and her glare and loud shouts are as vicious as her attempt at resisting you physically as you drag her toward the two looming rods.",
          );
        }
        html('<br><br>');
        s.descroll = random(1, 5);
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(': ');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (s.masterlove >= 10 && s.scarefactor <= 2) {
            text(' ');
            if (s.descroll === 1) {
              text('Are you fucking insane? I will never let you push my body over those… those things! Let me go!');
            }
            text(' ');
            if (s.descroll === 2) {
              text("You can't be fucking serious! Leave me! Fucker!");
            }
            text(' ');
            if (s.descroll === 3) {
              text('Are you out of your mind? Never! Let me go!');
            }
            text(' ');
            if (s.descroll === 4) {
              text("I said no! You're insane! Stop it!");
            }
            text(' ');
            if (s.descroll === 5) {
              text('Fuuuck no! Get your hands off me!');
            }
            text(' ');
          } else {
            text(' ');
            if (s.descroll === 1) {
              text('Fucking perv! Fucking asshole! Leave me alone!');
            }
            text(' ');
            if (s.descroll === 2) {
              text("Asshole! I'll fucking kill you! Leave me alone!");
            }
            text(' ');
            if (s.descroll === 3) {
              text('Fucking asshole! Leave me alone, please!');
            }
            text(' ');
            if (s.descroll === 4) {
              text("You're insane. Noooo!");
            }
            text(' ');
            if (s.descroll === 5) {
              text('I fucking hate you! You need help! Let me go!');
            }
            text(' ');
          }
          text(' ');
        });
        html('<br><br>');
        s.descroll = random(1, 5);
        if (s.descroll === 1) {
          text(
            "The fight ends after another minute's struggle, when you slide her panting and sweaty body down over the two rods and fixate her arms and legs against the chair.",
          );
        }
        text(' ');
        if (s.descroll === 2) {
          text(
            'The horrible ordeal takes another five minutes of struggle, curses, and flailing arms before her limp body slides down over the two shafts that bury themselves deep inside her cavities.',
          );
        }
        text(' ');
        if (s.descroll === 3) {
          text('You have to daze ');
          show(s.girlname, '$girlname');
          text(
            ' with a couple of hard slaps, which gives you enough time to slide her shivering body down over the two rods and fixate her limbs against the sides of the metal chair.',
          );
        }
        text(' ');
        if (s.descroll === 4) {
          text(
            'You have struggle long and hard to get her into position. After three agonizing minutes, you can finally take a step back and look at her panting body being fixated against the stool, with its two rods buried deep inside her cavities. ',
          );
          show(s.girlnames, '$girlnames');
          text(' sharp fingernails have left reddish marks all over your body, however.');
        }
        text(' ');
        if (s.descroll === 5) {
          text(
            "It takes another fierce struggle and a series of exchanging slaps before you're finally able to slide the ",
          );
          if (s.age <= 19) {
            text('young');
          }
          text(' girl down over the two rods and fixate her limp body against the sides of the chair. ');
        }
        html('<br><br>');
        show(s.girlname, '$girlname');
        html(' has lost <strong>3 Health points!</strong> ');
        if (s.descroll >= 4) {
          html("<br>You've lost <strong>2 Health points!</strong>");
          s.masterhealth -= 2;
        }
        text(' ');
        s.health -= 3;
        text(' ');
        s.tempstamina -= 5;
        text(' ');
        s.stampoints -= 2;
        text(' ');
        s.analwear += 7;
        text(' ');
        s.pussywear += 7;
        text(' ');
        if (s.analxp <= 10) {
          s.analwear += 3;
        }
        text('  ');
      }
      text('  ');
    }
    text(' ');
    if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) >= 40) {
      text(' ');
      if (s.descroll === 1) {
        text(
          "The girl begins to shiver violently as her coming fate sinks in - but it's not a shiver from fear, it's a response to true, sexual excitement. You can feel the girl's lust shaking her entire body as you force it down on the two massive shafts. They bury themselves deep inside her vagina and anus - making the girl scream from both pain and sexual passion. She lets out a long, final moan as her butt touches the seat of the stool.",
        );
      }
      text(' ');
      if (s.descroll === 2) {
        show(s.girlname, '$girlname');
        html(
          ' looks at you with a nervous smile. She moves herself toward the stool and begins, without the slightest hesitation, to insert the two wooden dildos into her anal and vaginal cavities. The girl lets out a scream of sexual excitement and pain as they bury themselves deep inside her shivering body. <br>' +
            '<br>',
        );
        if (s.body <= 2) {
          text(
            "She's actually too young to be exposed to something so hideous as this, but the fact that her body trembles from uncontrollable lust makes it a bit easier for you to justify your deed.",
          );
        }
      }
      text(' ');
      if (s.descroll === 3) {
        text(
          'You have no problem forcing her toward the stool - she willingly follows your lead and starts to pant passionately as the two shafts bury themselves deeper and deeper in her anus and vaginal cavity. ',
        );
        show(s.girlname, '$girlname');
        html(
          ' screams out in pain as her ass finally touches the seat of the stool. <br><br>' +
            'Her eyes are pleading for you to continue punishing her.',
        );
      }
      text(' ');
      if (s.descroll === 4) {
        text(
          'The girl willingly walks to the chair, stroking the two massive shafts with her hands before letting you lift her ',
        );
        if (s.body <= 2) {
          text('little');
        }
        text(' body on top of them. When they penetrate her cavities, ');
        show(s.girlname, '$girlname');
        text(
          ' screams from both pleasure and pain - and finally lets out a loud moan as her ass touches the seat of the stool. She’s smiling toward you with wet, shivering lips, begging for you to continue her punishment.',
        );
      }
      text(' ');
      if (s.descroll === 5) {
        text(
          " The girl lets you push her toward the chair with passionate excitement while gazing eagerly at the looming rods that reassure her she's about to feel pain. After lifting ",
        );
        if (s.body <= 2) {
          text('the teenager');
        } else {
          text('her');
        }
        text(
          ' on top of them, you perceive a notable tremor running through her body as you force it down over the two wooden shafts. ',
        );
        show(s.girlname, '$girlname');
        text(
          ' screams and moans as they penetrate her anus and vagina simultaneously - but the cries are replaced by aroused moans as her ',
        );
        if (s.body <= 2) {
          text('little');
        }
        text(' ass touches the seat of the stool. ');
      }
      text(' ');
      s.pain += 1;
      text(' ');
      if (s.descroll2 === 1) {
        text(
          'You then start to tie her arms and ankles to the stool, making the girl unable to move away from her degrading position.',
        );
      }
      text(' ');
      if (s.descroll2 === 2) {
        text(
          'Before tying the girl down with the leather straps, you play with her body by taking hold of her waist and move her a few inches up and down. This sadistic act causes her to scream out in pain again. ',
        );
      }
      text(' ');
      if (s.descroll2 === 3) {
        text(
          'You then tie her really hard against the stool, making the girl unable to move away from her painful position.',
        );
      }
      text(' ');
      if (s.descroll2 === 4) {
        text(
          "Then, while shushing her like she's a child, you start tying the girl down on the chair. She's left completely defenseless and stuck in a very painful position, that her conflicting emotions try to absorb with fullest devotion.",
        );
      }
      text(' ');
      if (s.descroll2 === 5) {
        text(
          'After holding her chin up in a dominant way, you begin to tie her to the stool, leaving her shivering from pain and excitement.',
        );
      }
      text(' ');
      s.arousal += 2;
      text(' ');
      if (s.arousal <= 0) {
        s.arousal = 2;
      }
      text(' ');
      s.pain += 1;
      text(' ');
      s.analwear += 7;
      text(' ');
      s.pussywear += 7;
      text(' ');
      if (s.analxp <= 5) {
        s.analxp += 1;
      }
      text(' ');
      if (s.analxp <= 10) {
        s.analwear += 3;
      }
      text('  ');
    }
    text('  ');
  }
  text(' ');
  if (s.offcloth === 4) {
    text(' ');
    include('MainThreatEngine');
    text(' ');
    t.ran = random(1, 3);
    text(' ');
    if (s.defcount >= 2) {
      s.chance += 20;
    }
    text(' ');
    if (s.defcount >= 3) {
      s.chance += 20;
    }
    text(' ');
    if (s.defcount >= 5) {
      s.chance += 10;
    }
    text(' ');
    if (s.defcount >= 10) {
      s.chance += 10;
    }
    text(' ');
    if (s.defcount >= 15) {
      s.chance += 10;
    }
    text(' ');
    if (s.defcount >= 25) {
      s.chance += 10;
    }
    text(' ');
    if (s.defcount >= 50) {
      s.chance += 10;
    }
    html(' <b>You:</b> ');
    el('em', {}, () => {
      text(' ');
      if (s.defcount >= 2 && s.defcount <= 4) {
        text(' ');
        if (t.ran === 1) {
          show(s.girlname, '$girlname');
          text(
            ', I don’t like your attitude. You’ve not behaved in a way that is expected from a slave, and I intend to punish you for that. And don’t make this harder for you, just accept it. We’ll be done… Soon… I promise. Now, come with me.',
          );
        }
        text(' ');
        if (t.ran === 2) {
          text('Alright, ');
          if (s.age <= 19) {
            text('young lady');
          } else {
            show(s.girlname, '$girlname');
          }
          text(
            ', I have to say that I am bit disappointed. It’s your attitude. I don’t like it, and I intend to correct you before this goes too far. Now follow me, down to the dungeon. This will be over really quick if you just do as I say.',
          );
        }
        text(' ');
        if (t.ran === 3) {
          show(s.girlname, '$girlname');
          text(
            '. Come here. I need to talk to you. … There are some things about your behavior that I find… not appropriate for a girl of your status. It’s a shame really, what I am about to do. But I see no other way than to stop this at the doorstep before it becomes too uncontrollable. You’re tasting my belt, whether you want to or not. And please, don’t make this harder than what it already is. We’ll be done soon. Now, come with me.',
          );
        }
        text(' ');
      }
      text(' ');
      if (s.defcount >= 5 && s.defcount <= 9) {
        text(' ');
        if (t.ran === 1) {
          show(s.girlname, '$girlname');
          text(
            "! Come here! We need to have a little discussion you and I. Your behavior is unacceptable and it has reached a point where I see no other option than to punish you. A corporal punishment. Now, this will all be over soon and I'll go easy on you if you just follow me down to the dungeon. So, let's go",
          );
          if (s.age <= 19 && s.masterage >= 34) {
            text(', young lady');
          } else {
          }
          text('!');
        }
        text(' ');
        if (t.ran === 2) {
          show(s.girlname, '$girlname');
          text(
            "… I thought so highly of you… But you've disappointed me. Acting out, defying your Master. You've earned yourself a good spanking. So, follow me to the dungeon. Let's get this over with. I promise you'll be back up here in no time if you just do as I tell you. Fore once! ",
          );
        }
        text(' ');
        if (t.ran === 3) {
          if (s.girlid === 1) {
            show(s.girlname, '$girlname');
            text(
              ". Come here. That little ass of yours deserves a good whipping. You've been acting out against your Master in a way I cannot accept. I don’t know what that Mr. Robert did to you when you behaved like this, but at my household, things are different. Now, will you follow me to the special room, or do I have to drag you there?",
            );
          } else {
            text('Hey, ');
            show(s.girlname, '$girlname');
            text(
              ". Come here. I think we got some serious issues here. You're defying me in a way that's really not okay. I don’t think you're taking your slave duties seriously. Unfortunately, I'll now have to show you the consequences. I have my belt ready and you and I are heading down to the rack. I advise you to follow me and just suffer through this. Refuse, and I'll have to double the number of lashes. Have I made myself clear?",
            );
          }
        }
        text(' ');
      }
      text(' ');
      if (s.defcount >= 10 && s.defcount <= 19) {
        text(' ');
        if (t.ran === 1) {
          text('Hey, ');
          show(s.girlname, '$girlname');
          text(
            "! I just can't take your attitude anymore! You're behaving like an insolent brat, like you're my wife or something. I cannot accept that behavior from you. It has unfortunately led to a point where a corporal punishment is the only option to correct this. So, follow me. You're spending some time at the rack with your Master. Hopefully, it'll make you see things more clearly. ",
          );
        }
        text(' ');
        if (t.ran === 2) {
          text(
            "I've had it with you! This attitude must stop. Right now. I'm going to demonstrate how seriously I think your insolent behavior is. Follow me, we'll spend the day down in my dungeon.",
          );
        }
        text(' ');
        if (t.ran === 3) {
          show(s.girlname, '$girlname');
          text(
            ". I don’t understand why you have to act like this. Like some insolent bitch who thinks she owns this place. I'm gonna act hard on you, and I hope you'll understand why. Clothes off. Follow me. I'm tying you to the rack.",
          );
        }
        text(' ');
      }
      text(' ');
      if (s.defcount >= 20) {
        text(' ');
        if (t.ran === 1) {
          show(s.girlname, '$girlname');
          text(
            '! This just can’t continue. You’ve been a very, very bad girl, and I intend to teach you a lesson. It cannot go on like this. It’s absolutely unthinkable. So, you’ve earned yourself a good number of lashes. And if you don’t follow me to the rack this instant, I’ll just double the number of strikes. So, do you wanna do this the hard or the easy way',
          );
          if (s.age <= 19) {
            text(', young lady');
          }
          text('?');
        }
        text(' ');
        if (t.ran === 2) {
          text(
            "Hey, I've had it with you and your fucking attitude! You're like a diva, acting like I AM your fucking slave. It's unbelievable! I'm gonna have to punish you really hard, to end this menace. Follow me! Or do you feel like playing this the hard way?",
          );
        }
        text(' ');
        if (t.ran === 3) {
          text(
            "I have no words. Your attitude...! It's driving me fucking insane! You're acting like a spoiled princess, thinking I'm your fucking servant or something. Well, that's gonna change. Right now. I'm going to punish your ",
          );
          if (s.age <= 19) {
            text('teenage');
          } else {
            text('little');
          }
          text(' ass and make you understand your position. Follow me!');
        }
        text(' ');
      }
      text(' ');
    });
    html('<br><br>');
    if (s.chance >= 1) {
      text(' ');
      t.mani = true;
      text(' ');
      include('Success');
      html('<br><br> A combination of dominant words, masculine superiority and the fact that ');
      show(s.girlname, '$girlname');
      html(
        ' indeed has been acting in an improper manner are enough to persuade the girl to follow you downstairs. <br>' +
          '<br>',
      );
      el('b', {}, () => {
        show(s.girlname, '$girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (s.willpower <= 19) {
          text(' ');
          if (s.defcount >= 2 && s.defcount <= 4) {
            text(' ');
            if (t.ran === 1) {
              text(' ');
              if (s.girlid === 14 && s.broway >= 20) {
                text("Alright… I'll accept my punishment and I'll… I'll think about what I've done wrong. Sorry, ");
                show(s.callname, '$callname');
                text(
                  ", your brother tried to teach me obedience with his whip… I should've listened better back then. ",
                );
              } else {
                text(
                  "I… (sobbing) I'm sorry for my behavior. It was not my intention to… to act like that. Please, forgive me!",
                );
              }
              text(' ');
            }
            text(' ');
            if (t.ran === 2) {
              text(
                "(Sobbing) Oh… Okay… Please, just promise it won't hurt that much, okay? I'll listen better in the future. I swear!",
              );
            }
            text(' ');
            if (t.ran === 3) {
              text(
                "No… I… I'm so, so sorry if I've done something wrong. Okay, I'll… I'll take your belt. I'll stand naked and ready to receive my punishment… But please, please don't do more than ten lashes. I beg you. I've already learned my lesson.",
              );
            }
            text(' ');
          }
          text(' ');
          if (s.defcount >= 5 && s.defcount <= 19) {
            text(' ');
            if (t.ran === 1) {
              text(
                "I'm so sorry if I've done something wrong. I… I understand. I've been sloppy and… hard to control. It was not my intention to make you angry. I'll stick my naked butt out really good. But… Please, let it be over quickly! I beg you, ",
              );
              show(s.callname, '$callname');
              text('.');
            }
            text(' ');
            if (t.ran === 2) {
              if (s.girlid === 14 && s.broway <= 19) {
                text(
                  "I'm so sorry… (sobbing) Your… Your brother never punished me like this… I… I guess I'm still used to his calmer ways of handling things. But I'll improve, I promise.",
                );
              } else {
                text(
                  "I'm gonna do better! I promise! Okay, I'll…. I'll take my punishment. Just… Just don't do anything that'll hurt me… Please… Promise that.",
                );
              }
              text(' ');
            }
            text(' ');
            if (t.ran === 3) {
              if (s.girlid === 2) {
                text(
                  "Sir… I… I don’t think I deserve it but… I'll take your punishment anyway. I believe I've come a long way. From an unruly raider girl to this… This obedient slave that I am now. Okay… After you, ",
                );
                show(s.callname, '$callname');
                text('.');
              } else {
                text(
                  "(Sobbing) I… I… Guess I've been a bad slave and… And I promise I'll improve. I also guess that I… deserve getting punished. I'm… ready…",
                );
              }
            }
            text(' ');
          }
          text(' ');
          if (s.defcount >= 20) {
            text(' ');
            if (t.ran === 1) {
              text(
                "Alright… Alright, no, I get it… (Sobbing)… I'm so sorry. There must've been some form of misunderstanding. I… I'll go with you… I'll do it the easy way. But please, promise it won't hurt too much?",
              );
            }
            text(' ');
            if (t.ran === 2) {
              text('Sorry… I never mean to act as a… diva… I just… No, never mind, ');
              show(s.callname, '$callname');
              text(". I'll go with you. Let's get this thing over with…");
            }
            text(' ');
            if (t.ran === 3) {
              text('(Faint sobbing) … I never meant… To insult you, ');
              show(s.callname, '$callname');
              text(". Please, please I promise I'll improve myself. Just… (sobbing) Go easy on me…");
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.willpower >= 20 && s.willpower <= 39) {
          text(' ');
          if (s.defcount >= 2 && s.defcount <= 4) {
            text(' ');
            if (t.ran === 1) {
              text(
                'Please… I… I don’t think… I deserve this… But… Okay, just a few lashes, alright? Not more than five? Please, I’ll do better. I promise!',
              );
            }
            text(' ');
            if (t.ran === 2) {
              text(
                'No… Please… Alright… Just a couple of lashes then. Promise? And I’ll try to improve myself. You have my word, Sir.',
              );
            }
            text(' ');
            if (t.ran === 3) {
              if (s.girlid === 1) {
                text(
                  "Mr. Robert never touched my ass in that way… (Sobbing) He… He was just… always kind to me. Personal. I… I'll go with you voluntarily, okay, but please, please, don’t make it more than ten lashes? I'm too small to handle more than that… I beg you.",
                );
              } else {
                text('(Shivering voice) P… P… Perfectly clear, ');
                show(s.callname, '$callname');
                text(
                  "… (Sobbing) I'll go with you and… I understand what you're saying. There's no other way to punish me? Okay… I'll stick my ass out. Just… Make it quick, alright?",
                );
              }
            }
            text(' ');
          }
          text(' ');
          if (s.defcount >= 5 && s.defcount <= 19) {
            text(' ');
            if (t.ran === 1) {
              text(
                "I never meant to disrespect you. Please, please can't we just… forget about this and start over? No…? Okay, I'll… (faint sobbing) I'll prepare myself. I guess I had it coming…",
              );
            }
            text(' ');
            if (t.ran === 2) {
              text(
                "No! Please! Please, I don’t think I deserve that! Okay… I'll follow you, but you have to promise it'll be over soon? Please. I… I'll really do my best to improve.",
              );
            }
            text(' ');
            if (t.ran === 3) {
              text(
                "To be honest, I don’t think I deserve this… But… I am your slave and I'll follow you… I don’t have any other option, do I?",
              );
            }
            text(' ');
          }
          text(' ');
          if (s.defcount >= 20) {
            text(' ');
            if (t.ran === 1) {
              text(
                'Alright… I guess I don’t have much choice, do I? I know you could kill me anytime so… Alright. But please… Just… make it quick, okay?',
              );
            }
            text(' ');
            if (t.ran === 2) {
              text(
                'N… No… Certainly not. Okay… I guess I have no other option, right? Even if I strongly disagree with you. (Sigh) Okay… But make it really, quick, please!',
              );
            }
            text(' ');
            if (t.ran === 3) {
              text(
                "I've never intended to… Act that way… Well, alright… I'll do it. If you promise it'll be over really quick? And please… Don’t be too hard on me… (faint sobbing)",
              );
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.willpower >= 40) {
          text(' ');
          if (s.defcount >= 2 && s.defcount <= 4) {
            text(' ');
            if (t.ran === 1) {
              text(
                "And I don’t like your attitude! Talking to me like that. But I guess I have no choice. You're bigger than I and… Never mind. Alright, let's get this thing over with.",
              );
            }
            text(' ');
            if (t.ran === 2) {
              text(
                "Shit… You're pulling the classic Master-slave card. (Laughs) Okay, but I'll not give you the pleasure of breaking my spirits. Five lashes, that's enough. You hear? And don't try to turn this into some perverted shit, okay?",
              );
            }
            text(' ');
            if (t.ran === 3) {
              text(
                "(Laughs) Are you fucking serious? Well, what you're doing is not gonna change anything. … Alright, I know I'm legally your slave. I'll follow you down to the rack and stick my ass out really good. But I'll not twitch. I'll not scream. And this will certainly not turn me into some obedient cock-worshipping slut, okay? And ten lashes, max. Or else I'll kill you when we're done!",
              );
            }
            text(' ');
          }
          text(' ');
          if (s.defcount >= 5 && s.defcount <= 19) {
            text(' ');
            if (t.ran === 1) {
              text(
                "Oh… The big, bad slave owner yearning for some naked, female flesh to punish? (Laughs) Alright. I can see you've made up your mind. Fighting you would certainly avoid this, but I guess the pain I'll be feeling when I'm clawing your eyes out is worse than taking a couple of lashes. Alright… After you… dear Master (fake smile).",
              );
            }
            text(' ');
            if (t.ran === 2) {
              text(
                "You're fucking perverted… Well… Alright. There's not much I can do other than entering a deadly fight with you? Okay. But don't overdo it!",
              );
            }
            text(' ');
            if (t.ran === 3) {
              text(
                "Alright, I get it. You want to make a display of your power. Fuck… Okay… I guess I have no choice. Let's get this over with. I'm gonna smile through the entire ordeal, just so you know. This will no change anything.",
              );
            }
            text(' ');
          }
          text(' ');
          if (s.defcount >= 20) {
            text(' ');
            if (t.ran === 1) {
              text(
                "Fuck you! Maybe my behavior is because you're such a stupid asshole? Alright, I can see you've made up your mind. This will not change anything. I can take a few lashes… Nothing I'm worried about. But don't try anything stupid! I'll kick your balls over to Redhaven Market if you do.",
              );
            }
            text(' ');
            if (t.ran === 2) {
              text(
                "I thought divas turned you on, asshole? (Smiles) Alright… I can take a couple of lashes. No worries. I'll do it just because I don’t fucking care about you. At all… So, are we moving?",
              );
            }
            text(' ');
            if (t.ran === 3) {
              text(
                "Fucking asshole… Hey, get your hands of… Okay, forget it. Fuck this. I'll take your lashes. It's nothing. You strike like a pussy anyway. After you, Miss.",
              );
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
      });
      text(' ');
      if (s.nightblock >= 1) {
        html('<br><br>');
        el('div', { class: 'blink_me' }, () => {
          el('strong', {}, () => {
            el('em', {}, () => {
              show(s.girlnames, '$girlnames');
              text(' butt plug has been removed!');
            });
          });
        });
        if (s.nightblock === 1) {
          s.ownaplug1 += 1;
        }
        if (s.nightblock === 2) {
          s.ownaplug2 += 1;
        }
        if (s.nightblock === 3) {
          s.ownaplug3 += 1;
        }
        if (s.nightblock === 4) {
          s.ownaplug4 += 1;
        }
        s.nightblock = 0;
        s.take = 1;
        t.brbelow = true;
      }
      html('<br>');
      if (t.brbelow === undefined) {
        html('<br>');
      }
      text(' ');
      show(s.girlname, '$girlname');
      text(' is ready to receive her punishment at the rack. ');
      t.rando = random(1, 3);
      text(' ');
      if (s.willpower >= 60 && setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 29 && t.rando === 1) {
        s.willpower -= 2;
        s.scarefactor += 1;
      }
      text(' ');
      if (
        s.willpower >= 30 &&
        s.willpower <= 59 &&
        setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 29 &&
        t.rando === 1
      ) {
        s.willpower -= 2;
      }
      text(' ');
      s.humiliation += 1;
      text(' ');
      if (s.traitjaded <= 49) {
        s.happiness -= 2;
      }
      text(' ');
      s.bondready = 1;
      text(' ');
      s.punok = s.defcount;
      text(' ');
      s.getnaked = true;
      text(' ');
    }
    text(' ');
    if (s.chance <= 0) {
      text(' ');
      t.mani = true;
      text(' ');
      include('Fail');
      html('<br><br> Despite ');
      show(s.girlnames, '$girlnames');
      html(' recent attitude, your words fail to make her understand her errors. <br><br>');
      el('b', {}, () => {
        show(s.girlname, '$girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (s.willpower <= 19) {
          text(' ');
          if (s.defcount >= 2 && s.defcount <= 4) {
            text(' ');
            if (t.ran === 1) {
              text(
                "(Kneeling down) I will not accept that you believe I'm… that girl you're describing (sobbing). I am your devout slave and I worship you. Please, show mercy!",
              );
            }
            text(' ');
            if (t.ran === 2) {
              text(
                "I don’t think you're in a state of mind to sanction such vital decisions. Come. Let's get you to bed. You need some rest, dear ",
              );
              show(s.callname, '$callname');
              text(' (shivering voice).');
            }
            text(' ');
            if (t.ran === 3) {
              text("I have absolutely no idea what you're talking about, ");
              show(s.callname, '$callname');
              text('. I am your devout slave. ');
              if (s.avatars >= 2) {
                text("You're probably referring to ");
                show(s.avIn_girlname, '$avIn_girlname');
                text('… (shivering voice) I know she can be troublesome… ');
                if (s.avIn_girlid === 1) {
                  text(
                    "Don't let her cute, innocent face fool you. That Mr. Robert managed to turn her into such a slut.",
                  );
                }
              } else {
                text("There must be another girl or an earlier servant of yours that you're referring to?");
              }
            }
            text(' ');
          }
          text(' ');
          if (s.defcount >= 5 && s.defcount <= 19) {
            text(' ');
            if (t.ran === 1) {
              text("What… I… I'm not sure what you're talking about, Sir. That can't involve me?");
            }
            text(' ');
            if (t.ran === 2) {
              text(
                "I'm sorry to say this but I have to disagree with you. You've probably mixed me up with someone else. I'll be on my way…. (scared voice).",
              );
            }
            text(' ');
            if (t.ran === 3) {
              text(
                "Sorry, what was that? I have some chores to do and I don’t think you're referring to… me? I'm a bit confused here… I'll just be on my way.",
              );
            }
            text(' ');
          }
          text(' ');
          if (s.defcount >= 20) {
            text(' ');
            if (t.ran === 1) {
              text(
                "Sorry… I know I've done some bad things and all but that's in the past. I'm a completely new slave now. So, let's just forget about that, ",
              );
              show(s.callname, '$callname');
              text('. Shall we?');
            }
            text(' ');
            if (t.ran === 2) {
              if (s.avatars >= 2) {
                text('Oh, sorry, I think you want to speak to ');
                show(s.avIn_girlname, '$avIn_girlname');
                text('. ');
                if (s.avIn_busy >= 1) {
                  text("Let me fetch her when she's available.");
                }
                text(" It must be her you're referring to.");
              } else {
                text(
                  "I strongly disagree, great Master… That's not me you're painting a picture of. I am a devout slave. Surely, you must speak of another girl from your past?",
                );
              }
            }
            text(' ');
            if (t.ran === 3) {
              text(
                "But… (sobbing) Dear Master… I've behaved like a girl should do. I… I have no idea what you're talking about. Let's… have this discussion tomorrow. I need to… attend some chores.",
              );
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.willpower >= 20 && s.willpower <= 39) {
          text(' ');
          if (s.defcount >= 2 && s.defcount <= 4) {
            text(' ');
            if (t.ran === 1) {
              text("I… I really don’t think I deserve that. I don’t know what the hell you're talking about. ");
              if (s.avatars >= 2) {
                text('Are you… perhaps referring to ');
                show(s.avIn_girlname, '$avIn_girlname');
                text('? ');
                if (s.avIn_girlid === 1) {
                  text(
                    'I saw that pansy faced little bitch steal some nuts the other day. Mr. Robert built a bad foundation with that girl… So… yes… ',
                  );
                }
              }
              text(
                " In either case, I'll not obey you on this. Let's have a discussion about chores instead. If you're referring to me.",
              );
            }
            text(' ');
            if (t.ran >= 2) {
              text(
                "(Nervous smile) But… Sir… I… I don’t believe that's a very good idea… I've been such a good girl and a great slave. I… I think… No, I cannot agree to that.",
              );
            }
            text(' ');
          }
          text(' ');
          if (s.defcount >= 5) {
            text(' ');
            if (t.ran === 1) {
              text('I strongly disagree, ');
              show(s.callname, '$callname');
              text(". I don’t know where you're getting all this from? ");
              if (s.avatars >= 2) {
                text('I guess ');
                show(s.avIn_girlname, '$avIn_girlname');
                text(' has been speaking bad stuff about me again?');
              } else {
                text(
                  "If you've spoken to Mrs. Tillingast, our neighbor, it wasn’t me! Redhaven is crawling with orphans you know!",
                );
              }
            }
            text(' ');
            if (t.ran === 2) {
              text(' ');
              if (s.avatars >= 2) {
                text('What? Are these ');
                show(s.avIn_girlnames, '$avIn_girlnames');
                text(
                  " words? I have not behaved badly, you've just been manipulated by her! Please, sort all that stuff out before making such accusations… ",
                );
                show(s.callname, '$callname');
                text('. ');
              } else {
                text("No… For fuck's sake. Mrs. Tillingast is all over my face again. ");
                if (s.daysa >= 3) {
                  text("She's spreading lies!");
                } else {
                  text(
                    "I know I'm new here and all but… She threw me a bad eye the moment we passed her on the street. Just the other day when I got here. Maybe I have a look-a-like that’s done something to her?",
                  );
                }
              }
              text(' ');
            }
            text(' ');
            if (t.ran === 3) {
              text(
                "No… Please… That's not me you're talking about. Let's just calm down, okay, and have this conversation tomorrow. I'm gonna… Leave now… Sir…",
              );
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.willpower >= 40) {
          text(' ');
          if (s.defcount >= 2 && s.defcount <= 4) {
            text(' ');
            if (t.ran === 1) {
              text('(Laughs) In your dreams. You have five seconds to leave this room before I smack your face. Okay?');
            }
            text(' ');
            if (t.ran === 2) {
              text('(Laughs) Are you serious? I have other stuff to do today. Don’t have time to listen to some ');
              if (s.masterage >= 45) {
                text('old');
              } else {
                text('mad');
              }
              text(" man's cries. ");
            }
            text(' ');
            if (t.ran === 3) {
              text('Not gonna happen. Now take a step back to that doorstep over there and leave me alone, okay?');
            }
            text(' ');
          }
          text(' ');
          if (s.defcount >= 5 && s.defcount <= 19) {
            text(' ');
            if (t.ran === 1) {
              text(
                "You're so cute when you're mad. Or ugly… Anyway. I'm done listening to you. Get your ass out of my sight so I can do this shit in peace, okay?",
              );
            }
            text(' ');
            if (t.ran === 2) {
              text(
                "What the hell… I'm not gonna stand here taking all that shit. Okay, if I deserved it, maybe, but I honestly don’t think I do. I am your servant, sure, but that doesn’t mean you can go all Dixie plantation owner over my ass. Got it?",
              );
            }
            text(' ');
            if (t.ran === 3) {
              text(
                "Are you stupid for real? Or are we playing a game here? I could take a whipping if I really deserved it, but I think I'm doing a pretty damn good job here. ",
              );
              if (s.respect >= 15) {
                text('Especially out on the battlefield, together with you.');
              }
              text(' So. Are you fucking done?');
            }
            text(' ');
          }
          text(' ');
          if (s.defcount >= 20) {
            text(' ');
            if (t.ran === 1) {
              if (s.respect >= 20) {
                text(
                  "Alright, I respect you, and I've fought many battles at your side. But this shit you're trying to pull? Not funny. Okay. Are you done?",
                );
              } else {
                text(
                  'What the hell are you trying to pull? Get outta my face, leave me alone, and I might forget about this. Okay? You got one chance.',
                );
              }
            }
            text(' ');
            if (t.ran === 2) {
              text('Okay, you got one chance to take that back. No? Well, screw you too. ');
            }
            text(' ');
            if (t.ran === 3) {
              text("You can't be serious? (Laughs) I thought not. Okay, funny. Are you done? I got stuff to do.");
            }
            text(' ');
          }
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (s.defevent === undefined) {
              html('<br><br>');
              show(s.girlnames, '$girlnames');
              html(' <strong>Defiance (+2)</strong> has increased even more! ');
              s.defevent = true;
              text(' ');
              s.defcount += 2;
              text(' ');
            }
            text('  ');
          });
        }
        text('  ');
      });
    }
    text(' ');
    t.nodef = true;
    text(' ');
    delete s.offcloth;
    text('  ');
  }
  text(' ');
  delete s.getnaked;
  text(' ');
  s.activedildo = 2;
}
