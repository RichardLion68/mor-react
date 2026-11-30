// Migrated from Twine passage "SedPos".
import { el, html, include, random, s, setup, show, t, text } from '../../api';

export const meta = { name: 'SedPos', tags: [] };

export default function p_SedPos() {
  s.descroll = random(1, 3);
  text(' ');
  s.descroll2 = random(1, 4);
  text(' ');
  s.descroll3 = random(1, 5);
  text(' ');
  s.descroll4 = random(1, 5);
  text(' ');
  t.ran = random(1, 5);
  text(' ');
  s.bedroom = s.mch.bedroom.level;
  text(' ');
  s.bedroom += 1;
  text(' ');
  s.liveroom = s.mch.liveroom.level;
  text(' ');
  s.liveroom += 1;
  text(' ');
  s.bathroom = s.mch.bathroom.level;
  text(' ');
  s.bathroom += 1;
  text(' ');
  if (
    s.girlid === 13 &&
    s.masterlove <= 59 &&
    s.casualmake === true &&
    s.willpower >= 10 &&
    setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39
  ) {
    text(' ');
    t.cat = true;
    html(' Caitlin gives you an indifferent gaze as you approach her. <br><br><strong>Caitlin:</strong> ');
    el('em', {}, () => {
      text(' ');
      if (t.ran === 1) {
        text(
          ' Thank you for the attention, Master – but it isn’t necessary, I’m your slave – I’ll go to bed with you right now without all the foreplay. I’m already nice and wet for you, because of the TotaLube. How do you want me?',
        );
      }
      text(' ');
      if (t.ran === 2) {
        text(
          ' Really, Master – that isn’t necessary, I understand you have needs and I’ve pledged myself to fulfilling them, per our agreement. You’ve been very fair with me lately, so just tell me what you want and I’ll do it.',
        );
      }
      text(' ');
      if (t.ran === 3) {
        text(
          ' Master, I appreciate that you are trying to set the mood, but it isn’t necessary. My body is available to you, as we agreed. I can suck your cock, if you want, to make it hard and wet before you stick it in me. All you have to do is ask.',
        );
      }
      text(' ');
      if (t.ran === 4) {
        text(
          'You want me to satisfy you, Master? You don’t need to talk me into anything. I’m already wet for you – I took my TotaLube this morning. Tell me what you need.',
        );
      }
      text(' ');
      if (t.ran === 5) {
        text(
          ' You don’t need to do that, Master. I’m your slave, not some girl who is a little out of your league that you’re trying to pick up in a bar. You don’t need to make me wet for it – the TotaLube does that for you. Come on, tell me what you want and I promise I’ll leave you satisfied.',
        );
      }
      text(' ');
    });
    html(
      '<br><br><strong><em>' +
        'Caitlin will only respond to, or allow, seduction attempts if her WILLPOWER is below 10, her Corruption is above 39 or if her Affection toward you is Amiable or higher. <br>' +
        '<br>' +
        "Note that you need to finish Caitlin's quest in order to raise her affection above Friendly!</em>" +
        '</strong> ',
    );
  }
  text(' ');
  if (s.casualmake === true && t.cat !== true) {
    text(' ');
    if (s.descroll === 1) {
      text('You stroll casually toward ');
      show(s.girlname, '$girlname');
      text(' and place yourself in front of her.');
    }
    text(' ');
    if (s.descroll === 2) {
      text('With your hands tucked in your pockets, you walk over to ');
      show(s.girlname, '$girlname');
      text(' and say:');
    }
    text(' ');
    if (s.descroll === 3) {
      text('You walk toward ');
      show(s.girlname, '$girlname');
      text(' with a casual smile and place yourself next to her.');
    }
    text(' ');
    if (s.descroll === 2) {
      html('<br><br><strong>You: </strong>');
      el('em', {}, () => {
        text(' ');
        if (s.descroll4 === 1) {
          text('Hello. ');
          if (s.weatherroll <= 3) {
            text('Really bad weather today… But… How are you feeling? Not as bad, I hope?');
          } else {
            text('How are you feeling?');
          }
        }
        text(' ');
        if (s.descroll4 === 2) {
          text('You look a bit tight. Need help with that? (Smile)');
        }
        text(' ');
        if (s.descroll4 === 3) {
          text("Hi. What's up?");
        }
        text(' ');
        if (s.descroll4 === 4) {
          text("Hey. What's up?");
        }
        text(' ');
        if (s.descroll4 === 5) {
          text('Ah, just the girl I was thinking about.');
        }
        text(' ');
      });
      text(' ');
    }
    html('<br><br>');
    if (s.happiness >= 10 && s.willpower >= 1) {
      text(' ');
      if (s.masterlove >= 10 && s.scarefactor <= 1) {
        text(' ');
        if (s.descroll !== 2) {
          text(' ');
          if (s.descroll2 === 1) {
            text('The girl looks up at you with questioning eyes.');
          }
          text(' ');
          if (s.descroll2 === 2) {
            text(
              ' The girl seems confused about why you want her attention but awaits your next move without saying anything. ',
            );
          }
          text(' ');
          if (s.descroll2 >= 3) {
            html('The girl looks up at you and says: <br><br>');
            el('b', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text(' ');
              if (s.descroll3 === 1) {
                text('Yes, what do you want');
                if (s.masterlove >= 75) {
                  text(' dear');
                }
                text('?');
              }
              text(' ');
              if (s.descroll3 === 2) {
                text('How can I help you?');
              }
              text(' ');
              if (s.descroll3 === 3) {
                text('Yes? Did you need anything');
                if (s.masterlove >= 75) {
                  text(' dear');
                }
                text('?');
              }
              text(' ');
              if (s.descroll3 === 4) {
                text('How can I help you, ');
                if (s.masterlove >= 75) {
                  text('dear');
                } else {
                  text('sir');
                }
                text('?');
              }
              text(' ');
              if (s.descroll3 === 5) {
                text('Ehh… Yes');
                if (s.masterlove >= 75) {
                  text(' dear');
                }
                text('?');
              }
              text(' ');
            });
            text(' ');
          }
          text(' ');
        } else {
          html(' The girl looks up at you and responds: <br><br>');
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (s.descroll4 === 1) {
              text(' ');
              if (s.descroll3 === 1) {
                if (s.weatherroll <= 3) {
                  text('Yeah, I agree. ');
                  if (s.age <= 19) {
                    text("It's making me sad.");
                  } else {
                    text('Been pouring all day. Better stay inside.');
                  }
                } else {
                  text('Hi… Yeah, do you think?');
                }
                text(" Well, ehm, I guess… I'm fine. ");
                if (s.masterlove >= 75) {
                  text('Why do you ask, dear?');
                }
                text(' ');
              }
              text(' ');
              if (s.descroll3 === 2) {
                if (s.weatherroll <= 3) {
                  text("It's terrible. ");
                  if (s.age <= 19) {
                    text('But still, I have to fight the urge to go out and jump in the puddles!');
                  } else {
                    text('I hate it.');
                  }
                } else {
                  text('I wouldn’t mind a walk later actually. ');
                }
                text(" Oh, ehm, I'm fine I guess!");
              }
              text(' ');
              if (s.descroll3 === 3) {
                if (s.weatherroll <= 3) {
                  text("Yep… The world's all wet right now…");
                } else {
                  text("We need some more coffee, if you're heading out.");
                }
                text(" Oh, ehm, thanks for asking. I'm feeling pretty good today.");
              }
              text(' ');
              if (s.descroll3 === 4) {
                if (s.weatherroll <= 3) {
                  text("Yeah, what's up with the weather? This isn’t normal.");
                } else {
                  text("If you're heading out, could you fetch me some chocolate, please?");
                }
                text("  Oh… Ehm, I guess I'm fine! Why do you ask?");
              }
              text(' ');
              if (s.descroll3 === 5) {
                text("Hello. Well, I guess I'm fine. Why do you ask");
                if (s.masterlove >= 75) {
                  text(', dear');
                }
                text('?');
              }
              text(' ');
            }
            text(' ');
            if (s.descroll4 === 2) {
              text(' ');
              if (s.descroll3 === 1) {
                text('Ehm, I don’t know, maybe later!');
              }
              text(' ');
              if (s.descroll3 === 2) {
                text("Ehh… Sure. That's nice of you.");
              }
              text(' ');
              if (s.descroll3 === 3) {
                if (s.masterlove >= 70) {
                  text("Oh, I'd love it!");
                } else {
                  text('Sure, why not?');
                }
              }
              text(' ');
              if (s.descroll3 === 4) {
                if (s.masterlove >= 70) {
                  text("That'd be wonderful, my dear!");
                } else {
                  text("Perhaps in a moment? I'm just gonna finish what I'm doing here.");
                }
              }
              text(' ');
              if (s.descroll3 === 5) {
                if (s.masterlove >= 70) {
                  text('Oh, you know exactly what a girl wants. Lovely.');
                } else {
                  text("Ehm, maybe later tonight? I'm a bit… busy right now.");
                }
              }
              text(' ');
            }
            text(' ');
            if (s.descroll4 === 3 || s.descroll4 === 4) {
              text(' ');
              if (s.descroll3 === 1) {
                text('Nothing out of the ordinary, I guess. What did you want?');
              }
              text(' ');
              if (s.descroll3 === 2) {
                text('Ow, hello. Ehm, nothing special. Got any plans?');
              }
              text(' ');
              if (s.descroll3 === 3) {
                if (s.masterlove >= 75) {
                  text("Ow, hello dear. I've missed you. I'm fine! Now that you're here.");
                } else {
                  text('Nothing special, really. Got any plans?');
                }
              }
              text(' ');
              if (s.descroll3 === 4) {
                text('Hi. ');
                if (s.masterlove >= 75) {
                  text('Nothing special, dear. Got any plans for us tonight?');
                } else {
                  text('Nothing special. Just minding my business.');
                }
              }
              text(' ');
              if (s.descroll3 === 5) {
                text('Oh, hello. ');
                if (s.masterlove >= 75) {
                  text('Just the person I was thinking about. (Smile)');
                } else {
                  text("Not much really. Just doing what I'm good at.");
                }
              }
              text(' ');
            }
            text(' ');
            if (s.descroll4 === 5) {
              text(' ');
              if (s.descroll3 === 1) {
                text('Oh, did you think about me? Why?');
              }
              text(' ');
              if (s.descroll3 === 2) {
                text('Ehm, have I done something wrong?');
              }
              text(' ');
              if (s.descroll3 === 3) {
                if (s.masterlove >= 75) {
                  text("You're sweet. I've been thinking about you too!");
                } else {
                  text('Why? Have I done something wrong?');
                }
              }
              text(' ');
              if (s.descroll3 === 4) {
                text('Oh, hello. ');
                if (s.masterlove >= 75) {
                  text("Well, dear, I've been thinking about you too!");
                } else {
                  text('Okay, and what did you want from me?');
                }
              }
              text(' ');
              if (s.descroll3 === 5) {
                if (s.masterlove >= 75) {
                  text('Oh, hi! Hehe, I hope those thoughts involved the two of us doing something nice together?');
                } else {
                  text('Okay, and what do you mean by that?');
                }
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
      if (s.masterlove <= 9 || s.scarefactor >= 2) {
        text(' ');
        if (s.willpower <= 19) {
          s.descroll2 -= 1;
        }
        text(' ');
        if (s.willpower <= 9) {
          s.descroll2 -= 1;
        }
        text(' ');
        if (s.descroll2 <= 1) {
          text(
            "You feel the girl's resentment the moment you come within a yard from her. She remains silent and looks the other way. ",
          );
        }
        text(' ');
        if (s.descroll2 === 2) {
          text(
            'The girl gives you an angry look before turning her head away. She doesn’t want to be close to you and her coldness is like a wall of thick ice. ',
          );
        }
        text(' ');
        if (s.descroll2 === 3) {
          text('The girl looks at you with anger and resentment before saying:');
        }
        text(' ');
        if (s.descroll2 === 4) {
          text("The girl sighs, obviously irritated that you've disturbed her. ");
        }
        text(' ');
        if (s.descroll2 >= 3) {
          html('<br><br>');
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (s.willpower <= 24) {
              text(' ');
              if (s.descroll3 === 1) {
                text('What do you want?');
              }
              text(' ');
              if (s.descroll3 === 2) {
                text('What the hell do you want?');
              }
              text(' ');
              if (s.descroll3 === 3) {
                text('Please, what is it? Are you gonna torture me again?');
              }
              text(' ');
              if (s.descroll3 === 4) {
                text('… Yes??');
              }
              text(' ');
              if (s.descroll3 === 5) {
                text('What do you want now?');
              }
              text(' ');
            } else {
              text(' ');
              if (s.descroll3 === 1) {
                text('What the fuck do you want?');
              }
              text(' ');
              if (s.descroll3 === 2) {
                text("Can't you see I'm busy? Please. Just leave me alone.");
              }
              text(' ');
              if (s.descroll3 === 3) {
                text("What the fuck is it? I'm not talking to you.");
              }
              text(' ');
              if (s.descroll3 === 4) {
                text("Please. Don’t bother me. You're not getting what you want.");
              }
              text(' ');
              if (s.descroll3 === 5) {
                text('What do you want, asshole?');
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
    }
    text(' ');
    if (s.happiness <= 9 && s.willpower >= 1) {
      text(' The girl is too depressed to even notice that you’re in her presence. ');
    }
    text(' ');
    if (s.willpower <= 0) {
      text(' ');
      if (s.descroll2 === 1) {
        text('The girl stops with whatever she was doing and looks down on the floor, acting submissively.');
      }
      text(' ');
      if (s.descroll2 === 2) {
        text('The girl looks toward you with submissive eyes and say:');
      }
      text(' ');
      if (s.descroll2 === 3) {
        text('The girl straightens herself and looks up at you submissively.');
      }
      text(' ');
      if (s.descroll2 === 4) {
        text('The girl looks you straight in the eyes and say in a submissive tone:');
      }
      html('<br><br>');
      el('b', {}, () => {
        show(s.girlname, '$girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (s.descroll !== 2) {
          text(' ');
          if (s.descroll3 === 1) {
            text('What do you want, ');
            show(s.callname, '$callname');
            text('? How can I please you?');
          }
          text(' ');
          if (s.descroll3 === 2) {
            text('Sir? What do you want?');
          }
          text(' ');
          if (s.descroll3 === 3) {
            text('What can I do for you, ');
            show(s.callname, '$callname');
            text('?');
          }
          text(' ');
          if (s.descroll3 === 4) {
            text('… Yes sir?');
          }
          text(' ');
          if (s.descroll3 === 5) {
            text('How… Can I be of service?');
          }
          text(' ');
        } else {
          text(' ');
          if (s.descroll4 === 1) {
            text(' ');
            if (s.descroll3 === 1) {
              text("I… I'm feeling happy now that you're here, ");
              show(s.callname, '$callname');
              text('.');
            }
            text(' ');
            if (s.descroll3 === 2) {
              text("I'm fine. I know my place and I'm happy.");
            }
            text(' ');
            if (s.descroll3 === 3) {
              if (s.masterlove <= 9 || s.scarefactor >= 2) {
                text("I… I'm feeling a bit sore since last time you had your way with me… But I'm… I'm happy.");
              } else {
                text("Everything's fine. I'm content. And you, ");
                show(s.callname, '$callname');
                text("? I hope I'm fulfilling every desire of yours?");
              }
              text(' ');
            }
            text(' ');
            if (s.descroll3 === 4) {
              if (s.masterlove <= 9 || s.scarefactor >= 2) {
                text("I'm feeling… w… wonderful. Happy to be your little ");
                if (s.wsex >= 1) {
                  text('wife');
                } else {
                  text('slave');
                }
                text(', ');
                show(s.callname, '$callname');
                text('.');
              } else {
                text("I'm feeling okay. Thanks for asking, ");
                show(s.callname, '$callname');
                text('.');
              }
              text(' ');
            }
            text(' ');
            if (s.descroll3 === 5) {
              if (s.masterlove <= 9 || s.scarefactor >= 2) {
                text("I… I'm happy. I'm still feeling good from when you had your way with me… Just a bit sore, ");
                show(s.callname, '$callname');
                text('.');
              } else {
                text("Everything's fine. Your ");
                if (s.wsex >= 1) {
                  text('wife');
                } else {
                  text('slave');
                }
                text(' is content, ');
                show(s.callname, '$callname');
                text(". I hope I'm satisfying you in a proper manner.");
              }
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.descroll4 === 2) {
            text(' ');
            if (s.descroll3 === 1) {
              text("If I'm tight, I beg you to fuck me harder, ");
              show(s.callname, '$callname');
              text('.');
            }
            text(' ');
            if (s.descroll3 === 2) {
              text("I'm always tight for you, ");
              show(s.callname, '$callname');
              text('. The two moons created my body openings to squeeze your cock whenever you want them to.');
            }
            text(' ');
            if (s.descroll3 === 3) {
              if (s.masterlove <= 9 || s.scarefactor >= 2) {
                text("I… I guess I'm a bit sore since you abused me. Thanks, ");
                show(s.callname, '$callname');
                text('.');
              } else {
                text('S… Sure, ');
                show(s.callname, '$callname');
                text(". I'm trying to maintain my body in every possible way. To please you.");
              }
              text(' ');
            }
            text(' ');
            if (s.descroll3 === 4) {
              if (s.masterlove <= 9 || s.scarefactor >= 2) {
                text("Yeah, I'm feeling a bit sore. ");
                if (s.whipmarks >= 4) {
                  text('And my ass is still burning from your punishment, ');
                  show(s.callname, '$callname');
                  text('.');
                }
              } else {
                text('Oh, thank you, ');
                show(s.callname, '$callname');
                text(". But it's not necessary. Let me take care of you instead.");
              }
              text(' ');
            }
            text(' ');
            if (s.descroll3 === 5) {
              if (s.masterlove <= 9 || s.scarefactor >= 2) {
                text("N… No, everything's… fine, my dear. You don’t need to.");
              } else {
                text('Oh… Thank you for taking care of your ');
                if (s.wsex >= 1) {
                  text('wife');
                } else {
                  text('slave');
                }
                text(', ');
                show(s.callname, '$callname');
                text('.');
              }
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.descroll4 === 3 || s.descroll4 === 4) {
            text(' ');
            if (s.descroll3 === 1) {
              text('Hello, ');
              show(s.callname, '$callname');
              text('. ');
              if (s.masterlove <= 9 || s.scarefactor >= 2) {
                text("I'm still a bit sore. But… It's good that my body comes to use.");
              } else {
                text("I'm feeling lovely. There's nothing better than being under your dominance.");
              }
              text(' ');
            }
            text(' ');
            if (s.descroll3 === 2) {
              text('Oh, hello, ');
              show(s.callname, '$callname');
              text('. ');
              if (s.masterlove <= 9 || s.scarefactor >= 2) {
                text("My body's still aching. But… I'm feeling… l… lovely otherwise. ");
              } else {
                text("Everything's fine. Nothing to complain about.");
              }
              text(' ');
            }
            text(' ');
            if (s.descroll3 === 3) {
              if (s.masterlove <= 9 || s.scarefactor >= 2) {
                text(
                  "I… I'm feeling wonderful. There's… nothing I want me than… than to continue being your little fuck toy…",
                );
              } else {
                text('Hello, ');
                show(s.callname, '$callname');
                text('! Wonderful as always. Being in such a fantastic household.');
              }
              text(' ');
            }
            text(' ');
            if (s.descroll3 === 4) {
              text('Hello, ');
              show(s.callname, '$callname');
              text('. ');
              if (s.masterlove <= 9 || s.scarefactor >= 2) {
                text(
                  "I'm… I'm fine. I was created to become your fuck toy, and… I… and I'm happy with that. Very happy.",
                );
              } else {
                text("Oh, I'm fine. Just doing what I'm supposed to do.");
              }
              text(' ');
            }
            text(' ');
            if (s.descroll3 === 5) {
              if (s.masterlove <= 9 || s.scarefactor >= 2) {
                text('I… I feel lovely… (faint sobbing)');
              } else {
                text("Absolutely great. And I hope you're feeling lovely too.");
              }
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.descroll4 === 5) {
            text(' ');
            if (s.descroll3 === 1) {
              text('Oh, is it time? You want to fuck me, ');
              show(s.callname, '$callname');
              text('?');
            }
            text(' ');
            if (s.descroll3 === 2) {
              text('How can I be of service?');
            }
            text(' ');
            if (s.descroll3 === 3) {
              text('Ah… Always at your service, ');
              show(s.callname, '$callname');
              text('.');
            }
            text(' ');
            if (s.descroll3 === 4) {
              text("Oh… Well, I'm always here, ");
              show(s.callname, '$callname');
              text('. You want to fuck me? Cum in my mouth?');
            }
            text(' ');
            if (s.descroll3 === 5) {
              text('Oh? What is it, ');
              show(s.callname, '$callname');
              text('? You want me to be your cum-bucket?');
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
      });
      text('  ');
    }
    text('  ');
  }
  text(' ');
  if (s.casualmake === false) {
    text(' ');
    if (s.sedpos === 0) {
      text(' ');
      if (s.passionmake === true) {
        text(' ');
        if (s.descroll === 1) {
          text('You approach ');
          show(s.girlname, '$girlname');
          text(
            " with an ingratiating smile. After placing yourself behind her, you start rubbing the girl's shoulders with tender devotion.",
          );
        }
        text(' ');
        if (s.descroll === 2) {
          text('You give ');
          show(s.girlname, '$girlname');
          text(' a gentle pat on the shoulder after placing yourself next to her.');
        }
        text(' ');
        if (s.descroll === 3) {
          text('You take ');
          show(s.girlnames, '$girlnames');
          text(' hand with gentle lovingness and pierce her with a compassionate gaze.');
        }
        text(' ');
      }
      text(' ');
      if (s.aggromake === true) {
        text(' ');
        if (s.descroll === 1) {
          text('You grab ');
          show(s.girlname, '$girlname');
          text(' by her shoulders and push her up against the wall.');
        }
        text(' ');
        if (s.descroll === 2) {
          text('You advance toward ');
          show(s.girlname, '$girlname');
          text(' from behind and pull her arm hard enough to spin her around, so that she’s facing you.');
        }
        text(' ');
        if (s.descroll === 3) {
          show(s.girlname, '$girlname');
          text(' is caught off guard and utters a surprised gasp when you grab her and pull her toward you.');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.sedpos === 1) {
      text(' ');
      if (s.passionmake === true) {
        text(' ');
        if (s.descroll === 1) {
          text('You seat yourself on the sofa beside ');
          show(s.girlname, '$girlname');
          text(' and give her a warm hug. ');
        }
        text(' ');
        if (s.descroll === 2) {
          text('You place yourself right in front of ');
          show(s.girlname, '$girlname');
          text(
            ', who’s sitting on the couch. After giving her an affectionate smile, you start stroking her shoulders and upper arms with loving tenderness.',
          );
        }
        text(' ');
        if (s.descroll === 3) {
          text('After sitting down on the couch beside ');
          show(s.girlname, '$girlname');
          text(
            ', you start caressing her arms and smother her hands with tender kisses. You’re smiling affectionately all the time, attempting to cradle her into a state of more comfort and trust. ',
          );
        }
        text(' ');
      }
      text(' ');
      if (s.aggromake === true) {
        text(' ');
        if (s.descroll === 1) {
          text(' You push the table aside, pull ');
          show(s.girlname, '$girlname');
          text(' up from the couch, and drag her toward you. She’s immediately aware of your ');
          if (s.cock >= 3) {
            text('massive');
          }
          text(' hardon as it throbs and grows steadily against her belly. ');
        }
        text(' ');
        if (s.descroll === 2) {
          text('You throw yourself over ');
          show(s.girlname, '$girlname');
          text(' and push her down against the ');
          if (s.liveroom === 1) {
            text('dirty');
          }
          text(
            ' pillows. Your lustful hunger then overwhelms her with invasive kisses and hands that show no mercy or respect to her sexual integrity.',
          );
        }
        text(' ');
        if (s.descroll === 3) {
          text('You come in from behind the couch and pull ');
          show(s.girlname, '$girlname');
          text(
            ' up from where she’s sitting. Her privacy is then invaded by kisses, bites, and hungry moans as you begin to violate your surprised victim.',
          );
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.sedpos === 2) {
      text(' ');
      if (s.passionmake === true) {
        text(' ');
        if (s.descroll === 1) {
          text('You kneel in front of ');
          show(s.girlname, '$girlname');
          text(
            ' and take her hands in yours with loving warmth. Then, while piercing her eyes with an affectionate gaze, you start to whisper comforting words that you hope will cradle her into an atmosphere of trust and relaxation. ',
          );
        }
        text(' ');
        if (s.descroll === 2) {
          text('You place yourself next to ');
          show(s.girlname, '$girlname');
          text(
            ' and begin to rub her back. You’re also using kind and careful words in an attempt to cheer her up and jolt her spirit with some positive energy.',
          );
        }
        text(' ');
        if (s.descroll === 3) {
          text('You place yourself beside ');
          show(s.girlname, '$girlname');
          text(
            ' and begin to massage her back while speaking kind and uplifting words. The sympathetic approach becomes more and more sexual, however, and you’re soon rubbing her thighs passionately with your hands.',
          );
        }
        text(' ');
      }
      text(' ');
      if (s.aggromake === true) {
        text(' ');
        if (s.descroll === 1) {
          show(s.girlname, '$girlname');
          text(
            " cries out when you grab the already agony-stricken girl by her shoulders and press her deeper into the sofa's pillows. Your mouth is all over your ",
          );
          if (s.wsex >= 1) {
            text("wife's");
          } else {
            text("slave's");
          }
          html(
            ' face in a matter of seconds, and you push your groin hard against her belly in a series of violent thrusts. <br>' +
              '<br>' +
              "It takes a couple of moments before the girl's able to scream out in terror over the new session of abuse you’re about to put her through. ",
          );
        }
        text(' ');
        if (s.descroll === 2) {
          text(
            "You move fast toward the sniveling female and pull her up from the couch. You’ve already overwhelmed her with a flurry of invasive kisses before she’s able to understand what's happening.",
          );
        }
        text(' ');
        if (s.descroll === 3) {
          text(
            'The saddened girl is horribly flabbergasted as you snatch her out from her consoling couch and begin to violate her body with bites, kisses, and groping hands that show neither mercy nor compassion.',
          );
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.sedpos === 3) {
      text(' ');
      if (s.passionmake === true) {
        text(' ');
        if (s.descroll === 1) {
          text('You interrupt ');
          show(s.girlname, '$girlname');
          text(
            ' with whatever she’s doing and pull her toward you. Your embrace is soft and delicate, and you try to be as kind and respectful as possible.',
          );
        }
        text(' ');
        if (s.descroll === 2) {
          text('You approach ');
          show(s.girlname, '$girlname');
          text(
            ' from behind and wrap your arms around her. Your embrace is caring and respectful - letting her know that you’re not holding her against her will, and that she’s able to walk away if feeling uncomfortable.',
          );
        }
        text(' ');
        if (s.descroll === 3) {
          text('You walk straight over the living room and embrace the girl with a warm hug.');
        }
        text(' ');
      }
      text(' ');
      if (s.aggromake === true) {
        text(' ');
        if (s.descroll === 1) {
          text('You interrupt ');
          show(s.girlname, '$girlname');
          text(
            ' by grabbing and pulling her violently toward you. Whatever she was holding slips to the floor and she gasps from shock when you start to overwhelm her with invasive kisses and butt-squeezing hands.',
          );
        }
        text(' ');
        if (s.descroll === 2) {
          text('You approach ');
          show(s.girlname, '$girlname');
          text(
            " carefully, but lash out with an unexpected brutality that causes her to whimper from shock and pain. You’ve managed to trap her body in a firm grip and begin to overwhelm her with kisses, bites, and groping hands before she's even able to grasp what happened.",
          );
        }
        text(' ');
        if (s.descroll === 3) {
          text('You grab ');
          show(s.girlname, '$girlname');
          text(
            ' and push her up against the wall, making her drop whatever she was holding. You’re then all over her body with groping hands and hungry kisses that invade her privacy in every possible way.',
          );
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.sedpos === 4) {
      text(' ');
      if (s.passionmake === true) {
        text(' ');
        if (s.descroll === 1) {
          text('After inquiring about ');
          show(s.girlnames, '$girlnames');
          text(
            ' reading, you begin to stroke her legs with a careful touch that never goes above the knees. Before you sit yourself down on the floor beside her, you’ve already begun massaging her feet, hoping that she’ll turn relaxed enough to let you take this one step further.',
          );
        }
        text(' ');
        if (s.descroll === 2) {
          text('You hover right behind ');
          show(s.girlnames, '$girlnames');
          text(
            ' reading material and look at it with fake interest. Your gaze is constantly trying to arouse her attention, and when you think you’ve gained it, you pull the girl up and embrace her with a warm hug. ',
          );
        }
        text(' ');
        if (s.descroll === 3) {
          text('You move ');
          show(s.girlnames, '$girlnames');
          text(
            ' reading material aside, pull her up, and grab her gently by the waist. You then drag her toward you and embrace her with a compassionate hug. ',
          );
        }
        text(' ');
      }
      text(' ');
      if (s.aggromake === true) {
        text(' ');
        if (s.descroll === 1) {
          text(
            'You approach the sitting girl and grab the thing she’s reading before throwing it away. You then jump onto ',
          );
          show(s.girlname, '$girlname');
          text(
            ' like a spider taking its prey, and start to overwhelm her with groping hands and lust-driven kisses. ',
          );
        }
        text(' ');
        if (s.descroll === 2) {
          text('You unintentionally push ');
          show(s.girlnames, '$girlnames');
          text(
            ' reading material right into her face as you almost smother her with your invasive maneuver. Before she’s able to act, you’re lying all over her with arms slithering like tentacles, searching their way down to her groin and groping around her breasts. ',
          );
        }
        text(' ');
        if (s.descroll === 3) {
          text('You push ');
          show(s.girlnames, '$girlnames');
          text(
            ' reading material aside and pull the startled girl into your embrace. And there, like a prey held by a predator, she’s overwhelmed by invasive sexual maneuvers as you kiss and bite at her neck, grope her groin, and squeeze her butt with savage hunger. ',
          );
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.sedpos === 5) {
      text(' ');
      if (s.passionmake === true) {
        text(' ');
        if (s.descroll === 1) {
          text('You grab ');
          show(s.girlname, '$girlname');
          text(
            ' by her shoulders and guide her over to the couch right beside the armchair. Her catatonic state makes the move easy – and you use her lowered guard to sweep into her personal space, where you begin to kiss and cradle the ',
          );
          if (s.body <= 2) {
            text('young');
          }
          text(' woman with respectful compassion. ');
        }
        text(' ');
        if (s.descroll === 2) {
          text('You kneel down behind the ');
          if (s.liveroom <= 1) {
            text('scruffy');
          }
          text(
            ' armchair and start to kiss and talk gently to the depressed girl. A minute later, your arms have embraced ',
          );
          show(s.girlname, '$girlname');
          text(
            ' enough to feel the warmth of her body against yours, and the two of you have, on your initiative, intertwined completely and are now sitting together on the small chair.',
          );
        }
        text(' ');
        if (s.descroll === 3) {
          text('You place yourself down on your knees in front of ');
          show(s.girlname, '$girlname');
          text(' and start to kiss, caress, and talk cheerful words to her.');
        }
        text(' ');
      }
      text(' ');
      if (s.aggromake === true) {
        text(' ');
        if (s.descroll === 1) {
          text(
            'The saddened girl utters a terrified gasp as you pull her up from the armchair and grab her firmly by the waist. Your hands are shamelessly all over ',
          );
          show(s.girlnames, '$girlnames');
          text(
            ' body and violate her integrity without a thought that it could worsen her currently fragile mental state.',
          );
        }
        text(' ');
        if (s.descroll === 2) {
          show(s.girlname, '$girlname');
          text(
            ' cries out as you sweep her up from the armchair and pull her into your grip. You begin to kiss and bite your way through her upper body, and she trembles in despair when your stubble rasps against her neck. ',
          );
        }
        text(' ');
        if (s.descroll === 3) {
          show(s.girlname, '$girlname');
          text(
            ' is freed from her depression for a couple of seconds, but it’s exchanged with an unexpected fear for her life, as your brutal manners almost snaps her neck when you pull her up from the armchair.',
          );
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.sedpos === 6) {
      text(' ');
      if (s.passionmake === true) {
        text(' ');
        if (s.descroll === 1) {
          text('You approach ');
          show(s.girlname, '$girlname');
          text(
            ' from behind, and the two of you look at each other in the reflection from the window. She’s able to ready herself before you pull her gently toward you and grab her by the waist. ',
          );
        }
        text(' ');
        if (s.descroll === 2) {
          text('You stand yourself beside ');
          show(s.girlname, '$girlname');
          html(' and look out through the window together with the girl.<br><br>');
          if (s.descroll2 === 1) {
            text('But right now, there’s not anything particularly interesting happening outside your house.');
          }
          text(' ');
          if (s.descroll2 === 2) {
            text(
              'The two of you get a good laugh as you observe your obese neighbor, who’s a baker, chasing away some scruffy-looking urchins from his shop.',
            );
          }
          text(' ');
          if (s.descroll2 === 3) {
            text(
              'There’s an interesting fight between a local Wrool-cat and a domestic earth dog happening in the alley outside your house. It’s quite common, as Wrools have started to invade Ikaanos just a few years ago. ',
            );
          }
          text(' ');
          if (s.descroll2 === 4) {
            text(
              'Some kids are playing on the street outside your house and you get a couple of smiles from observing them. ',
            );
            if (s.masterlove <= 9) {
              text(
                "But the girl’s uneasiness when she's in your presence makes her unaware of the happy scene outside, she’s instead staring the other way down the hallway.",
              );
            }
          }
          html('<br><br> After a couple of minutes, you make your move and start to pull ');
          show(s.girlname, '$girlname');
          text(' toward you. You’re careful, of course, and try to show her bodily integrity the uttermost respect. ');
        }
        text(' ');
        if (s.descroll === 3) {
          text('You wrap your arms around ');
          show(s.girlname, '$girlname');
          text(
            ' and look out through the window together with her for a couple of seconds, before moving your focus down to her neck, which you start to overwhelm with gentle kisses.',
          );
        }
        text(' ');
      }
      text(' ');
      if (s.aggromake === true) {
        text(' ');
        if (s.descroll === 1) {
          show(s.girlnames, '$girlnames');
          text(
            " head bangs lightly against your armored window as you swing her around, dazing her for a couple of seconds. The girl's caught in your web of invasive hands before she's able to react.",
          );
        }
        text(' ');
        if (s.descroll === 2) {
          show(s.girlname, '$girlname');
          text(' lets out a shriek of surprise as you grab her ');
          if (s.body <= 2) {
            text('small');
          }
          text(
            ' body and push it up against the window. People outside can observe the neck and back of a frightened girl that’s abused by her master as he’s overwhelming her with bites, kisses, and groping hands.',
          );
        }
        text(' ');
        if (s.descroll === 3) {
          text('You pull ');
          show(s.girlname, '$girlname');
          text(
            ' away from the window and push her up against the wall, where you start to bite and kiss the sensitive parts of your ',
          );
          if (s.wsex >= 1) {
            text("wife's");
          } else {
            text("slave's");
          }
          text(' body without any thoughts on her sexual integrity. ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.sedpos === 7) {
      text(' ');
      if (s.passionmake === true) {
        text(' ');
        if (s.descroll === 1) {
          text('You grab ');
          show(s.girlname, '$girlname');
          text(' by her shoulders and start to rub her back with gentle devotion.');
        }
        text(' ');
        if (s.descroll === 2) {
          text('You kneel down behind the ');
          if (s.liveroom <= 1) {
            text('scruffy');
          }
          text(' armchair and start to kiss and talk gently to the girl. A minute later, your arms have embraced ');
          show(s.girlname, '$girlname');
          text(
            ' enough to feel the warmth of her body against yours, and the two of you have, on your initiative, intertwined completely and are now sitting together on the small chair.',
          );
        }
        text(' ');
        if (s.descroll === 3) {
          text('You place yourself down on your knees in front of ');
          show(s.girlname, '$girlname');
          text(' and start to kiss, caress, and whisper uplifting words to her.');
        }
        text(' ');
      }
      text(' ');
      if (s.aggromake === true) {
        text(' ');
        if (s.descroll === 1) {
          text(
            'The girl utters a terrified gasp as you pull her up from the armchair and grab her by the waist. Your hands are shamelessly all over ',
          );
          show(s.girlnames, '$girlnames');
          text(' body and violate her sexual integrity without showing any form of respect.');
        }
        text(' ');
        if (s.descroll === 2) {
          show(s.girlname, '$girlname');
          text(
            ' cries out as you sweep her up from the armchair and pull her into your grip. You begin to kiss and bite your way through her upper body, and she trembles in despair when your stubble rasps against her neck.  ',
          );
        }
        text(' ');
        if (s.descroll === 3) {
          show(s.girlname, '$girlname');
          text(
            ' is freed from her meditative state for a couple of seconds, but it’s exchanged with an unexpected fear for her life, as your brutal manners almost snaps her neck when you pull her up from the armchair.',
          );
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.sedpos === 77) {
      text(' ');
      if (s.passionmake === true) {
        text(' ');
        if (s.descroll === 1) {
          text('You sit down beside ');
          show(s.girlname, '$girlname');
          text(
            ' and watch the screen for a couple of minutes. Meanwhile, your hand moves closer and closer to her back, and the moment she becomes aware of your embrace, you move in and kiss her on her forehead. ',
          );
        }
        text(' ');
        if (s.descroll === 2) {
          text('You sit down beside ');
          show(s.girlname, '$girlname');
          text(
            ' and try to seem genuinely interested in what’s happening on the screen. But it’s just a show to move closer and closer toward her. Your hand is patting her shoulder and stroking her long hair before she even understands your intentions.',
          );
        }
        text(' ');
        if (s.descroll === 3) {
          text('You move in and sweep down on ');
          show(s.girlname, '$girlname');
          text(
            ', effectively interrupting her screen time and exchanging it with "master time" instead. But you do it with the uttermost respect and caress her with gentleness – as you don’t want to seem too rude or too invasive. ',
          );
        }
        text(' ');
      }
      text(' ');
      if (s.aggromake === true) {
        text(' ');
        if (s.descroll === 1) {
          text(
            'You move in with determination and turn the screen off. A second later, you sweep up the startled girl from the floor and move her over to the couch where you begin to violate her body with kisses and groping hands, showing no respect at all toward her sexual integrity.',
          );
        }
        text(' ');
        if (s.descroll === 2) {
          text('You move in on ');
          show(s.girlname, '$girlname');
          text(
            ' and push her down on the floor, right beside the flashing screen, which continues its playback as you start to abuse the startled ',
          );
          if (s.body <= 2) {
            text('young');
          }
          text(' woman with invasive hands and kisses.');
        }
        text(' ');
        if (s.descroll === 3) {
          show(s.girlname, '$girlname');
          text(
            ' is caught off guard and bangs her head against the screen when you grab her and push her down onto the floor. The act dazes and impairs her physical defenses for a couple of seconds. You shamelessly use this moment to move in and rummage her body with your hands. ',
          );
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.sedpos === 8) {
      text(' ');
      if (s.passionmake === true) {
        text(' ');
        if (s.descroll === 1) {
          text('You place yourself behind ');
          show(s.girlname, '$girlname');
          text(
            ' as she’s working her hands in the sink. You begin to rub her neck after a few seconds, while trying to have a relaxed conversation that doesn’t give away any potential sexual intentions.',
          );
        }
        text(' ');
        if (s.descroll === 2) {
          text('You interrupt ');
          show(s.girlnames, '$girlnames');
          text(
            ' work by turning the faucet off and grabbing her wet arms with your hands. You then start to kiss her gently on the top of the head.',
          );
        }
        text(' ');
        if (s.descroll === 3) {
          text('You turn the faucet off and grab the girl gently by the waist before pulling her into your embrace.');
        }
        text(' ');
      }
      text(' ');
      if (s.aggromake === true) {
        text(' ');
        if (s.descroll === 1) {
          show(s.girlname, '$girlname');
          text(
            ' gasps from shock as you turn the girl around and bang her body against the sink. Your hands are instantly about, abusing her sexually and invading her bodily integrity with shameless groping and invasive maneuvers.',
          );
        }
        text(' ');
        if (s.descroll === 2) {
          text('You grab ');
          show(s.girlname, '$girlname');
          text(', swing her around, and pull her toward you with a sexually invasive maneuver.  ');
          if (s.descroll2 === 1 && s.cash >= 1) {
            html(
              '<br><br>The violent act makes her drop some of your kitchen wares, causing a replacement cost of 1$!',
            );
            s.cash -= 1;
          }
          text(' ');
        }
        text(' ');
        if (s.descroll === 3) {
          text('You approach ');
          show(s.girlname, '$girlname');
          text(
            ' from behind and push her down over the sink. She gasps from shock but can do little to stop you from abusing her ass as it sticks out naturally in her current posture.',
          );
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.sedpos === 9) {
      text(' ');
      if (s.passionmake === true) {
        text(' ');
        if (s.descroll === 1) {
          text('You place yourself behind ');
          show(s.girlname, '$girlname');
          text(
            ' and start to rub her shoulders while speaking gentle and passionate words. Meanwhile, your hands are slowly moving down over her chest, closer and closer to their goal – the two ',
          );
          if (s.body <= 2) {
            text('petite');
          } else {
            text('perfectly rounded');
          }
          text(' breasts that frame your ');
          if (s.wsex >= 1) {
            text("wife's");
          } else {
            text("slave's");
          }
          text(' beautiful upper body.');
        }
        text(' ');
        if (s.descroll === 2) {
          text('You pull ');
          show(s.girlname, '$girlname');
          text(' up from the chair and start to hug and kiss her with compassion and respectful devotion.');
        }
        text(' ');
        if (s.descroll === 3) {
          text('You sit yourself down beside ');
          show(s.girlname, '$girlname');
          text(
            ' at the kitchen table but move in rather quickly by rubbing her shoulders and kissing her hand with respectful devotion.',
          );
        }
        text(' ');
      }
      text(' ');
      if (s.aggromake === true) {
        text(' ');
        if (s.descroll === 1) {
          text('The chair falls to the floor when you grab ');
          show(s.girlname, '$girlname');
          html(
            ' and lift her up from behind. Your hands are instantly all over her body, invading her privacy in every possible way. <br>' +
              '<br>' +
              'She screams from agony as your teeth cause a sharp pain when they bite down on her neck like a vampire attacking his helpless prey.',
          );
        }
        text(' ');
        if (s.descroll === 2) {
          text(
            'The girl utters a loud gasp as you pull her up from the chair and start to rummage her body with painful bites and invasive kisses.',
          );
        }
        text(' ');
        if (s.descroll === 3) {
          text(
            'Whatever she’s holding falls to the floor when you pull her away from the chair and push her up against the kitchen cupboards. ',
          );
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.sedpos === 10) {
      text(' ');
      if (s.passionmake === true) {
        text(' ');
        if (s.descroll === 1) {
          text('You place yourself beside ');
          show(s.girlname, '$girlname');
          text(
            ' and let the odoriferous vapors emanating from her cooking surround the two of you for a few seconds. Then, while complimenting her kitchen skills, you let one of your hands slide up over her butt and wrap itself around her waist – as a supplementary sign of your appreciation. ',
          );
        }
        text(' ');
        if (s.descroll === 2) {
          text('After complimenting ');
          show(s.girlnames, '$girlnames');
          text(' cooking skills, you wrap your arms around her body and give her a gentle kiss on the neck.');
        }
        text(' ');
        if (s.descroll === 3) {
          text('You move in from behind and give ');
          show(s.girlname, '$girlname');
          text(' an unexpected kiss on the neck.');
        }
        text(' ');
      }
      text(' ');
      if (s.aggromake === true) {
        text(' ');
        if (s.descroll === 1) {
          text('You pull ');
          show(s.girlname, '$girlname');
          text(' away from her cooking and push her up against the closest wall with savage determination.');
        }
        text(' ');
        if (s.descroll === 2) {
          text('You move in from behind and grab ');
          show(s.girlname, '$girlname');
          text(
            ' hard enough to make her shout out in pain and surprise. You intend to let her continue her necessary work, but she’s supposed to do it while your hands are moving recklessly all over her private areas. ',
          );
        }
        text(' ');
        if (s.descroll === 3) {
          text('You move in from behind and grab ');
          show(s.girlnames, '$girlnames');
          text(
            ' ass and groin from two sides with your hands. The double violation makes her scream from shock, and she drops the stirring spoon she was holding in her hand.',
          );
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.sedpos === 11) {
      text(' ');
      if (s.passionmake === true) {
        text(' ');
        if (s.descroll === 1) {
          text('You place yourself behind ');
          show(s.girlname, '$girlname');
          text(
            ' and start to rub her shoulders while speaking gentle and passionate words. Meanwhile, your hands are slowly moving down over her chest, closer and closer to their goal – the two ',
          );
          if (s.body <= 2) {
            text('petite');
          } else {
            text('perfectly rounded');
          }
          text(' breasts that frame your ');
          if (s.wsex >= 1) {
            text("wife's");
          } else {
            text("slave's");
          }
          text(' beautiful upper body.');
        }
        text(' ');
        if (s.descroll === 2) {
          text('You pull ');
          show(s.girlname, '$girlname');
          text(
            ' up from the chair and start to hug and kiss her with compassion and respectful devotion. The slithering act unintentionally smears some food over her upper body.',
          );
        }
        text(' ');
        if (s.descroll === 3) {
          text('You sit yourself down beside ');
          show(s.girlname, '$girlname');
          text(
            ' at the kitchen table where she’s eating, but you move in rather quickly by rubbing her shoulders and kissing her hand.',
          );
        }
        text(' ');
      }
      text(' ');
      if (s.aggromake === true) {
        text(' ');
        if (s.descroll === 1) {
          text('The chair falls to the floor when you grab ');
          show(s.girlname, '$girlname');
          text(
            ' and lift her up from behind. Your hands are all over her body, invading her privacy, and she screams from pain as your teeth sink into her neck.',
          );
        }
        text(' ');
        if (s.descroll === 2) {
          text(
            'The girl gasps as you pull her up from the chair and start to rummage her body with painful bites and invasive kisses.',
          );
        }
        text(' ');
        if (s.descroll === 3) {
          text(
            'Whatever she’s holding falls to the floor when you pull her away from the chair and push her up against the kitchen cupboards. ',
          );
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.sedpos === 111) {
      text(' ');
      if (s.passionmake === true) {
        text(' ');
        if (s.descroll === 1) {
          text('You indicate to ');
          show(s.girlname, '$girlname');
          text(
            ' that she’s temporarily freed from her chores by removing the cleaning gear from her hands. Your embrace is swift but careful, and you try to balance between respectful devotion and lustful vigor by teasing the delicate areas of her body without too much invasiveness.',
          );
        }
        text(' ');
        if (s.descroll === 2) {
          text(
            'You move in from behind the maid and wrap your arms around her. She’s unable to continue as your overwhelming flurry of kisses and strokes lock her in a tightly curled position. ',
          );
        }
        text(' ');
        if (s.descroll === 3) {
          show(s.girlname, '$girlname');
          text(' is unable to continue when you pull her toward you and grab her gently by the waist. ');
        }
        text(' ');
      }
      text(' ');
      if (s.aggromake === true) {
        text(' ');
        if (s.descroll === 1) {
          show(s.girlname, '$girlname');
          text(' drops her equipment as you violently push her hands aside and drag her toward you.');
        }
        text(' ');
        if (s.descroll === 2) {
          text(' You move in from behind, grab ');
          show(s.girlname, '$girlname');
          text(
            ' by the hair, and pull her backward. She’s startled by the quick brutality and drops whatever she was holding in her hands. ',
          );
        }
        text(' ');
        if (s.descroll === 3) {
          text('You push ');
          show(s.girlnames, '$girlnames');
          text(' cleaning equipment away, grab her by the waist, and pull the startled woman toward you.');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.sedpos === 12) {
      text(' ');
      if (s.passionmake === true) {
        text(' ');
        if (s.descroll === 1) {
          text('You kneel down behind ');
          show(s.girlname, '$girlname');
          text(' and give her a gentle kiss on the neck.');
        }
        text(' ');
        if (s.descroll === 2) {
          text('You place yourself beside ');
          show(s.girlname, '$girlname');
          text(' and wrap your right arm around her shoulders.');
        }
        text(' ');
        if (s.descroll === 3) {
          text('You place yourself in front of ');
          show(s.girlname, '$girlname');
          text(' and bend over to give her a kiss on the lips.');
        }
        text(' ');
      }
      text(' ');
      if (s.aggromake === true) {
        text(' ');
        if (s.descroll === 1) {
          text('You pull ');
          show(s.girlname, '$girlname');
          text(
            ' away from the floor and push her up against the wall. She’s startled and freezes for a couple of seconds before she’s able to respond.',
          );
        }
        text(' ');
        if (s.descroll === 2) {
          text('You push ');
          show(s.girlname, '$girlname');
          text(
            ' further down onto the ground, causing her to bang her head against the floorboards. She’s startled by your manners, and you gain a couple of seconds to invade her body with your hands before she’s able to react.',
          );
        }
        text(' ');
        if (s.descroll === 3) {
          text('You move in from behind and pull ');
          show(s.girlname, '$girlname');
          text(
            ' up with a chokehold around her neck. Your intentions cannot be mistaken as your hands move between her groin and breasts with the hunger of a frantic bull.',
          );
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.sedpos === 13) {
      text(' ');
      if (s.passionmake === true) {
        text(' ');
        if (s.descroll === 1) {
          text('With a loving smile, you move in on ');
          show(s.girlname, '$girlname');
          text(
            ', sweep her around and begin to overwhelm her neck and cheeks with passionate kisses. She’s also feeling your hands as they squeeze her ',
          );
          if (s.body <= 2) {
            text('teenage');
          }
          text(' butt, and you use all your devotion in an attempt to get the same lustfulness back in response.');
        }
        text(' ');
        if (s.descroll === 2) {
          text('You place a gentle hand on ');
          show(s.girlnames, '$girlnames');
          text(' butt and turn her around so that she’s facing you.');
        }
        text(' ');
        if (s.descroll === 3) {
          text('You wrap your arms around ');
          show(s.girlname, '$girlname');
          text(' and give her a gentle kiss on the cheek. ');
        }
        text(' ');
      }
      text(' ');
      if (s.aggromake === true) {
        text(' ');
        if (s.descroll === 1) {
          text('You push ');
          show(s.girlname, '$girlname');
          text(' down on the bed and straddle your legs over her with determined brutality.');
        }
        text(' ');
        if (s.descroll === 2) {
          text('You move in quickly and push ');
          show(s.girlname, '$girlname');
          text(
            ' up against the wall. You then grab her arms and start to saturate her startled face with a flurry of invasive kisses.',
          );
        }
        text(' ');
        if (s.descroll === 3) {
          text('You grab ');
          show(s.girlname, '$girlname');
          text(
            " firmly around the waist and throw her down on the floor. Her startled dizziness enables you to move in and straddle her with your legs before she's able to react. ",
          );
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.sedpos === 14) {
      text(' ');
      if (s.passionmake === true) {
        text(' ');
        if (s.descroll === 1) {
          text('You place yourself on the bed beside ');
          show(s.girlname, '$girlname');
          text(' and begin to stroke one of her hands with gentle devotion. ');
        }
        text(' ');
        if (s.descroll === 2) {
          text('You place yourself beside ');
          show(s.girlname, '$girlname');
          text(
            ' and push her gently down on her back. She’s not overwhelmed by anything invasive – your only purpose is to make her comfortable. ',
          );
        }
        text(' ');
        if (s.descroll === 3) {
          text('While smiling suggestively, you place yourself beside ');
          show(s.girlname, '$girlname');
          text(' and start to rub her shoulder with one of your hands.');
        }
        html('<br><br><strong>You: </strong> ');
        el('em', {}, () => {
          text(' ');
          if (s.descroll3 === 1) {
            text("You're feeling relaxed? You want me to rub your shoulders?");
          }
          text(' ');
          if (s.descroll3 === 2) {
            text('How about a nice backrub? You deserve it.');
          }
          text(' ');
          if (s.descroll3 === 3) {
            text('Let me take care of you… ');
            if (s.masterage >= 46 && s.age <= 19) {
              text("I know I'm a fatherly figure to you. But I can be so much more.");
            }
          }
          text(' ');
          if (s.descroll3 === 4) {
            text("You're the best thing that's ever happened to me.");
          }
          text(' ');
          if (s.descroll3 === 5) {
            text("There's never a moment when you're not super-hot… (Smiling) You want me to rub your back?");
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (s.aggromake === true) {
        text(' ');
        if (s.descroll === 1) {
          text('You jump ');
          show(s.girlname, '$girlname');
          text(
            ' like a spider attacking its prey and overwhelm her with invasive kisses, while pushing her further down into the soft mattress. ',
          );
        }
        text(' ');
        if (s.descroll === 2) {
          text('You push ');
          show(s.girlname, '$girlname');
          text(' down on the bed and start to grope and invade her with slithering hands and rough kisses.');
        }
        text(' ');
        if (s.descroll === 3) {
          text('You pull ');
          show(s.girlname, '$girlname');
          text(
            " up from the bed and push her against the wall - hard enough to make her gasp from surprise and pain. Your hand is then instantly lodged around her groin, and she’s forced to endure a flurry of bites and kisses before even grasping what's happening to her.",
          );
        }
        html('<br><br><strong>You: </strong> ');
        el('em', {}, () => {
          text(' ');
          if (s.descroll3 === 1) {
            text("Now, your body's gonna serve its purpose!");
          }
          text(' ');
          if (s.descroll3 === 2) {
            text("You're too fucking hot for your own good! It's time to perform your duties.");
          }
          text(' ');
          if (s.descroll3 === 3) {
            text("You're my property. I wanna taste you!");
          }
          text(' ');
          if (s.descroll3 === 4) {
            text("I wanna fuckin' eat you alive!");
          }
          text(' ');
          if (s.descroll3 === 5) {
            text("It's time to serve your purpose, ");
            if (s.wsex >= 1) {
              text('wife');
            } else {
              text('slave');
            }
            text('!');
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.sedpos === 15) {
      text(' ');
      if (s.passionmake === true) {
        text(' ');
        if (s.descroll === 1) {
          text(
            'You lay down beside the sobbing girl and wrap your arm around her. You speak some consoling words and do your best to cheer her up. However, your intentions cannot hide for long. A couple of minutes later, ',
          );
          show(s.girlname, '$girlname');
          text(
            ' feels a warm hand gently caressing her breasts, after you’ve slowly slithered it underneath her blanket. ',
          );
        }
        text(' ');
        if (s.descroll === 2) {
          text('You try to console ');
          show(s.girlname, '$girlname');
          text(
            ' by using gentle kisses and hugs. Perhaps a loving approach is the best way to pull her out from her misery after all.',
          );
        }
        text(' ');
        if (s.descroll === 3) {
          text(
            'You place yourself beside your saddened servant and begin to cuddle and stroke her head with gentle strokes. Your hand clearly shows your intentions, however, as it goes further and further down, before finally reaching her ',
          );
          if (s.body <= 2) {
            text('petite');
          } else {
            text('perfectly rounded');
          }
          text(' breasts.');
        }
        html('<br><br><strong>You: </strong> ');
        el('em', {}, () => {
          text(' ');
          if (s.descroll3 === 1) {
            text('I think I know exactly what you need…');
          }
          text(' ');
          if (s.descroll3 === 2) {
            text("I'm really sorry if I've upset you. Let me show you my appreciation.");
          }
          text(' ');
          if (s.descroll3 === 3) {
            text("Hey, things could be so much worse. Come, let's cuddle for awhile.");
          }
          text(' ');
          if (s.descroll3 === 4) {
            text("You're so soft. Let me show you my appreciation.");
          }
          text(' ');
          if (s.descroll3 === 5) {
            text("You're a special girl. I'm sorry if I've upset you. But you'll get the hang of it eventually.");
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (s.aggromake === true) {
        text(' ');
        if (s.descroll === 1) {
          text('The sobs transform into gasps of terror as you throw yourself over ');
          show(s.girlname, '$girlname');
          text(' and begin to invade her body with groping hands and frantic kisses.');
        }
        text(' ');
        if (s.descroll === 2) {
          text('For a couple of seconds, ');
          show(s.girlname, '$girlname');
          text(
            ' cannot believe that you intend to molest her even further. She remains in a motionless state, unable to gather enough energy to resist as you move in with invasive hands and slimy',
          );
          if (s.masterage >= 46) {
            text(', old man’s');
          }
          text(' kisses.');
        }
        text(' ');
        if (s.descroll === 3) {
          text(
            'You jump the saddened girl with force and push her further down into the mattress. A flurry of frantic kisses abuse ',
          );
          show(s.girlname, '$girlname');
          text(
            " before she's able to react, and she's further frozen in horror when she feels your hands searching their way down in between her thighs. ",
          );
          if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 19) {
            html('<br><br>This horrible ordeal catapults her into an even worse mental state than before.');
          }
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.sedpos === 16) {
      text(' ');
      if (s.passionmake === true) {
        text(' ');
        if (s.descroll === 1) {
          text('You interrupt ');
          show(s.girlnames, '$girlnames');
          text(
            ' cleaning duties by giving her a warm hug. After gazing her beautiful face for a couple of seconds, you land a soft kiss on her cheek.',
          );
        }
        text(' ');
        if (s.descroll === 2) {
          text('You move in from behind and grab ');
          show(s.girlname, '$girlname');
          text(
            ' gently by the waist. A flurry of kisses and appreciative words then invade her entire world, making her unable to continue her chores.',
          );
        }
        text(' ');
        if (s.descroll === 3) {
          text('After removing ');
          show(s.girlnames, '$girlnames');
          text(' cleaning equipment, you take her face in your hands and gaze into it passionately.');
        }
        html('<br><br><strong>You: </strong> ');
        el('em', {}, () => {
          text(' ');
          if (s.descroll3 === 1) {
            text("You're so beautiful. And you smell so… perfect. Like a meadow of roses.");
          }
          text(' ');
          if (s.descroll3 === 2) {
            text('You smell like roses. So fresh. So… perfect.');
          }
          text(' ');
          if (s.descroll3 === 3) {
            text("I'm so proud of you. You're doing an excellent job.");
          }
          text(' ');
          if (s.descroll3 === 4) {
            text(
              "Why do you have to walk around lookin' so fucking hot all the time? Mmm… I'm really proud of you. You're the best thing that's ever happened to me.",
            );
          }
          text(' ');
          if (s.descroll3 === 5) {
            text("You're so beautiful. And you smell so… perfect. Like an angel.");
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (s.aggromake === true) {
        text(' ');
        if (s.descroll === 1) {
          show(s.girlname, '$girlname');
          text(
            ' drops her equipment when you grab her from behind and push her up against the wall inside the bathroom. You’re instantly at work kissing and groping her body, and she screams from shock when you begin to shamelessly fondle her pussy.',
          );
        }
        text(' ');
        if (s.descroll === 2) {
          text('You push ');
          show(s.girlname, '$girlname');
          text(' down on the floor and begin to touch, kiss, and fondle her body in a very invasive way.');
        }
        text(' ');
        if (s.descroll === 3) {
          text('You push ');
          show(s.girlname, '$girlname');
          text(' up against the wall and begin to molest her with invasive kisses and groping hands.');
        }
        html('<br><br><strong>You: </strong> ');
        el('em', {}, () => {
          text(' ');
          if (s.descroll3 === 1) {
            text("Good girl, workin' her master's bathroom… I want you to work on me before you continue.");
          }
          text(' ');
          if (s.descroll3 === 2) {
            text(
              "What a good girl. Cleaning her master's bathroom. Now I want your fucking servitude elsewhere for a while!",
            );
          }
          text(' ');
          if (s.descroll3 === 3) {
            text('I cannot control myself when I see you! I wanna eat you.');
          }
          text(' ');
          if (s.descroll3 === 4) {
            text("It's time to perform your duties elsewhere, ");
            if (s.wsex >= 1) {
              text('wife');
            } else {
              text('slave');
            }
            text('!');
          }
          text(' ');
          if (s.descroll3 === 5) {
            text("I wanna taste your body. Mmh… You're so fucking delicious!");
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.sedpos === 17) {
      text(' ');
      if (s.passionmake === true) {
        text(' ');
        if (s.descroll === 1) {
          text('You move into the bathroom and place yourself behind ');
          show(s.girlname, '$girlname');
          html(
            ', almost startling her with your swift entrance.<br><br>' +
              ' Your eyes meet in the reflection of the mirror before you place your hands over her shoulders. A wide, compassionate smile further confirms your kind devotion. ',
          );
        }
        text(' ');
        if (s.descroll === 2) {
          text('You grab ');
          show(s.girlnames, '$girlnames');
          text(' shoulders, turn her around toward you, and embrace her with a warm, loving hug.');
        }
        text(' ');
        if (s.descroll === 3) {
          text('You move up behind ');
          show(s.girlname, '$girlname');
          text(' and give her a gentle kiss on the back of her neck.');
        }
        text(' ');
      }
      text(' ');
      if (s.aggromake === true) {
        text(' ');
        if (s.descroll === 1) {
          text('You push ');
          show(s.girlname, '$girlname');
          text(
            ' up against the bathroom mirror and start to molest her body with invasive touches and kisses. She gasps in response to the unexpected move and has to endure your hand moving recklessly over her groin for a few seconds before she’s able to act. ',
          );
        }
        text(' ');
        if (s.descroll === 2) {
          text('You move up behind ');
          show(s.girlname, '$girlname');
          text(
            ' and meet her eyes in the reflection of the mirror for a few seconds. The act turns nasty right away as you pull her toward you by her hair and drag her recklessly into your embrace.',
          );
        }
        text(' ');
        if (s.descroll === 3) {
          text('You grab ');
          show(s.girlname, '$girlname');
          text(' by the waist and pull her toward you with a painful jerk.');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.sedpos === 18) {
      text(' ');
      if (s.passionmake === true) {
        text(' ');
        if (s.descroll === 1) {
          text('You move up behind ');
          show(s.girlname, '$girlname');
          text(
            " and gently grab her arms before pulling them out from the water. You're simultaneously kissing and tickling the back of her neck with playful kisses.",
          );
        }
        text(' ');
        if (s.descroll === 2) {
          text('You bend down beside ');
          show(s.girlname, '$girlname');
          text(
            ' and make laughing, playful comments about her chores, while caressing her back and moving your hand further and further toward her lower, more sensitive, parts.',
          );
        }
        text(' ');
        if (s.descroll === 3) {
          text('You take ');
          show(s.girlnames, '$girlnames');
          text(
            ' hands out from the water, wipe them off with a towel, and begin to smother them with passionate kisses. Your eyes are gazing passionately into hers all the time.',
          );
        }
        text(' ');
      }
      text(' ');
      if (s.aggromake === true) {
        text(' ');
        if (s.descroll === 1) {
          text('You pull ');
          show(s.girlname, '$girlname');
          text(
            ' away from the washing sink, grab her by the waist, and start violating her delicate areas with invasive hands and kisses.',
          );
        }
        text(' ');
        if (s.descroll === 2) {
          text('You push ');
          show(s.girlname, '$girlname');
          text(' down over the sink, causing both water and ');
          if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) >= 40) {
            text('nervous');
          } else {
            text('frightful');
          }
          text(' moans to splash around inside the bathroom. The hasty attack makes your ');
          if (s.wsex >= 1) {
            text('wife');
          } else {
            text('slave');
          }
          text(
            ' unable to react before your hands are all over her body, shamelessly groping and violating every delicate part of her private areas.',
          );
        }
        text(' ');
        if (s.descroll === 3) {
          text('You pull ');
          show(s.girlname, '$girlname');
          text(
            ' away from the sink and push her up against the wall, where you begin to invade her body with kisses and groping hands.',
          );
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.sedpos === 19) {
      text(' ');
      if (s.passionmake === true) {
        text(' ');
        if (s.descroll === 1) {
          text('A warm embrace suddenly interrupts ');
          show(s.girlnames, '$girlnames');
          text(
            ' cleaning duties. The loving atmosphere builds up even more as you gaze into her beautiful face and smile compassionately.',
          );
        }
        text(' ');
        if (s.descroll === 2) {
          text('You move in from behind, grab ');
          show(s.girlname, '$girlname');
          text(
            ' gently by the waist, and pull her up from the toilet seat. The passionate atmosphere builds up further with soft kisses and words of affection and confirmation.',
          );
        }
        text(' ');
        if (s.descroll === 3) {
          text('After pulling ');
          show(s.girlname, '$girlname');
          text(' up from her submissive stance, you take her face in your hands and gaze into it passionately.');
        }
        html('<br><br><strong>You: </strong> ');
        el('em', {}, () => {
          text(' ');
          if (s.descroll3 === 1) {
            text(
              "You're doing an excellent job. I'm proud of you. Let me show you my appreciation by taking care of you as well.",
            );
          }
          text(' ');
          if (s.descroll3 === 2) {
            text("You're the best girl I've ever had. I want you to know that.");
          }
          text(' ');
          if (s.descroll3 === 3) {
            text(
              "You're such a perfect addition to my household. I love watching you work. You're really good at what you're doing.",
            );
          }
          text(' ');
          if (s.descroll3 === 4) {
            text("I'm so proud of you. Come, let me show you my appreciation.");
          }
          text(' ');
          if (s.descroll3 === 5) {
            text("You're fantastic. Look at the nice job you've done. Let me show my appreciation. ");
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (s.aggromake === true) {
        text(' ');
        if (s.descroll === 1) {
          show(s.girlname, '$girlname');
          text(
            ' hits the edge of the toilet seat when you grab her from behind and push her up against the wall. You’re instantly at work, kissing and groping, causing her to gasp from shock and surprise as you move recklessly all over her body.',
          );
        }
        text(' ');
        if (s.descroll === 2) {
          text('You pull ');
          show(s.girlname, '$girlname');
          text(' away from the toilet and throw her down on the ');
          if (s.bathroom >= 3) {
            text('tiled');
          } else {
            text('wooden');
          }
          text(' floor, where she’s overwhelmed by invasive touches and kisses. ');
        }
        text(' ');
        if (s.descroll === 3) {
          text('You pull ');
          show(s.girlname, '$girlname');
          text(
            ' away from the toilet seat and push her up against the wall, where you begin to molest her with invasive kisses and groping hands.',
          );
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.sedpos === 119) {
      text(' ');
      if (s.passionmake === true) {
        text(' ');
        if (s.descroll === 1) {
          text(
            ' You excuse yourself as you invade this very private moment, but instead of leaving the bathroom, you move up behind ',
          );
          show(s.girlname, '$girlname');
          text(
            ' and grab her shoulders passionately. Gentle kisses then overwhelm her neck and cheeks, as you try to summon a swirl of arousal that will make her willing to carry on with your heated initiative. ',
          );
        }
        text(' ');
        if (s.descroll === 2) {
          text('You move in silently and place yourself behind ');
          show(s.girlname, '$girlname');
          text(
            '. Your hands are instantly at work, rubbing her neck and shoulders with devoted passion. Heated kisses, placed all around the back of her neck, further confirms your intentions. ',
          );
        }
        text(' ');
        if (s.descroll === 3) {
          text(' You excuse your bad manners but still decide to invade the bathroom, despite of ');
          show(s.girlnames, '$girlnames');
          text(
            ' very private session with herself. She’s instantly met by a passionate gaze from you, however, and you build on your respectfulness by moving in from behind and wrapping your arms around her upper body. ',
          );
        }
        text(' ');
      }
      text(' ');
      if (s.aggromake === true) {
        text(' ');
        if (s.descroll === 1) {
          text(' You shove ');
          show(s.girlnames, '$girlnames');
          text(
            ' shaving equipment aside and push her up against the wall. Your hands are instantly at work, taking passionate, aggressive chunks of her integrity away. She also has to endure a flurry of smothering kisses and bites that invade every crevasse of her upper body.',
          );
        }
        text(' ');
        if (s.descroll === 2) {
          text(' You invade ');
          show(s.girlnames, '$girlnames');
          text(
            ' private moment by rushing into the bathroom, where you grab her by the shoulders and push her up against the wall.',
          );
        }
        text(' ');
        if (s.descroll === 3) {
          text(' You invade ');
          show(s.girlnames, '$girlnames');
          text(' private session by entering the bathroom, where you instantly pull the startled ');
          if (s.body <= 2) {
            text('young');
          }
          text(
            " woman away from her position and push her up against the wall. Before she's able to react, your hands have already invaded her delicate areas, which you overtake with selfish pleasure. ",
          );
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.sedpos === 20) {
      text(' ');
      if (s.passionmake === true) {
        text(' ');
        if (s.descroll === 1) {
          text(' You move up behind ');
          show(s.girlname, '$girlname');
          text(
            ", but she's able to see you in the hallway mirror, which saves her from an uncomfortable surprise when you wrap your arms around her upper body.",
          );
        }
        text(' ');
        if (s.descroll === 2) {
          text(' You call out to avoid startling ');
          show(s.girlname, '$girlname');
          text(' before wrapping your hands over her upper body.');
        }
        text(' ');
        if (s.descroll === 3) {
          text(' You place yourself in front of ');
          show(s.girlname, '$girlname');
          text(
            ' and smile at her. Your palms then move up and embrace her shoulders, but you try to show the uttermost respect by using attentive softness, from which she could easily break herself free. ',
          );
        }
        text(' ');
      }
      text(' ');
      if (s.aggromake === true) {
        text(' ');
        if (s.descroll === 1) {
          text(' You move in from behind, grab ');
          show(s.girlname, '$girlname');
          text(
            " by the waist, and push her up against the wall. She's still standing facing away from you, which gives you full access to her ass. And you're not wasting a moment of that opportunity; just a few seconds after throwing ",
          );
          show(s.girlname, '$girlname');
          text(
            ' into the wall, your fingers have locked themselves around her groin and begun to grope up and down between her two cavities.',
          );
        }
        text(' ');
        if (s.descroll === 2) {
          text(' You pull ');
          show(s.girlname, '$girlname');
          text(
            " away from whatever she's doing and fling her half-way down toward the floor. In that exposed position, you begin to kiss and molest her body with heated passion, showing no respect to her sexual integrity.",
          );
        }
        text(' ');
        if (s.descroll === 3) {
          text('You leap out toward ');
          show(s.girlname, '$girlname');
          text(
            ", grab her arm, and pull her into your aggressive embrace, in which she's exposed to a selfish female-craving passion that slithers itself around her body.",
          );
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.sedpos === 21) {
      text(' ');
      if (s.passionmake === true) {
        text(' ');
        if (s.descroll === 1) {
          text(
            'You walk right over to the kneeling girl, squat down, and gaze appreciatively into her eyes. A sincere hug accompanies your friendliness, and you hope that the throbbing warmth of your body against hers will raise ',
          );
          show(s.girlnames, '$girlnames');
          text(' possibility to continue this loving initiative voluntarily.');
        }
        text('  ');
        if (s.descroll === 2) {
          text('You walk over to ');
          show(s.girlname, '$girlname');
          text(
            " and pull her up from the floor into your warm embrace. Your arms wrap around her like a squid attacking a shark - but in contrast to a predator, you're holding her in a respectful manner that she's able to break free from at any moment.",
          );
        }
        text(' ');
        if (s.descroll === 3) {
          text("You make sure that she notices you when you enter the hallway, as you don't want to startle or make ");
          show(s.girlname, '$girlname');
          text(
            " uncomfortable. She's pulled into your embrace right away, though, and you make sure that she's aware of your intentions, even if you're currently acting in a respectful manner.",
          );
        }
        text(' ');
      }
      text(' ');
      if (s.aggromake === true) {
        text(' ');
        if (s.descroll === 1) {
          text('You startle ');
          show(s.girlname, '$girlname');
          text(
            " as you pull her from the floor and press her up against the wall opposite your coat stand. She's not able to catch her breath before your invasive hands are all over her body, searching their way into the sacred crevasses of her female figure.",
          );
        }
        text(' ');
        if (s.descroll === 2) {
          text('You pull ');
          show(s.girlname, '$girlname');
          text(
            ' up by the hair and force her into an involuntary embrace, where your tongue immediately tries to pry her lips open.',
          );
        }
        text(' ');
        if (s.descroll === 3) {
          text(' You charge ');
          show(s.girlname, '$girlname');
          text(
            ', grab her by the waist, and pull her up from the floor before carrying her over to the wall opposite your coat stand, where you begin your audacious molestation.  ',
          );
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.sedpos === 23) {
      text(' ');
      if (s.passionmake === true) {
        text(' ');
        if (s.descroll === 1) {
          text(' You move over to the bed and place yourself right next to ');
          show(s.girlname, '$girlname');
          text(
            ". After saying a couple of appreciative words, your hand has wrapped itself around her shoulders, and she's not able to comment on that move before you've landed a kiss on her cheek. ",
          );
        }
        text(' ');
        if (s.descroll === 2) {
          text(' You place yourself on the bed right next of ');
          show(s.girlname, '$girlname');
          html(
            ' and give her a passionate gaze.<br><br>' +
              ' You try to charm her with some well-placed words at first but move quickly into a more physical nature by gently grabbing her hands and pushing your body up against hers.  ',
          );
        }
        text(' ');
        if (s.descroll === 24) {
          text(' You move in casually and place yourself on the bed, right next to ');
          show(s.girlname, '$girlname');
          text(
            '. Your arm has wrapped itself around her shoulders ten seconds later, and your passionate gaze pierce her eyes with loving devotion.',
          );
        }
        text(' ');
      }
      text(' ');
      if (s.aggromake === true) {
        text(' ');
        if (s.descroll === 1) {
          text(' The molestation begins immediately as you jump onto ');
          show(s.girlname, '$girlname');
          text(' like a spider attacking its prey.');
        }
        text(' ');
        if (s.descroll === 2) {
          text(' You jump onto the bed, straddle yourself over ');
          show(s.girlname, '$girlname');
          text(' and begin to smother her with invasive kisses and disrespectful groping.');
        }
        text(' ');
        if (s.descroll === 3) {
          text(' You place yourself on the foot-end of the bed and pull ');
          show(s.girlnames, '$girlnames');
          text(
            ' feet toward you, making her slide a couple of feet over the bedsheets before ending up underneath you, startled and surprised.',
          );
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.sedpos === 24) {
      text(' ');
      if (s.passionmake === true) {
        text(' ');
        if (s.descroll === 1) {
          text('You move in casually behind ');
          show(s.girlname, '$girlname');
          text(' and begin to kiss and caress her neck, showing no form of invasiveness or dominant behavior. ');
        }
        text(' ');
        if (s.descroll === 2) {
          text('You place yourself in front of ');
          show(s.girlname, '$girlname');
          text(' and take her face in your hands while gazing passionately into her eyes.');
        }
        text(' ');
        if (s.descroll === 3) {
          text(' You move in casually and place yourself behind ');
          show(s.girlname, '$girlname');
          text(
            " before wrapping your arms around her waist. Five seconds later, she's getting her neck soaked with passionate kisses, and you hope that the feeling of your warm body will propel her into a state of mutual sexual arousal. ",
          );
        }
        text(' ');
      }
      text(' ');
      if (s.aggromake === true) {
        text(' ');
        if (s.descroll === 1) {
          text('You shock ');
          show(s.girlname, '$girlname');
          text(
            " when you enter the guestroom and push her down, flailing and gasping, onto the bed. Before she's able to react, you've jumped up beside her and started to pry her lips open with your tongue. ",
          );
        }
        text(' ');
        if (s.descroll === 2) {
          text('You move in and grab ');
          show(s.girlname, '$girlname');
          text(' by the waist, push her ');
          if (s.body <= 2) {
            text('little');
          }
          text(' body up against the wall, and start to molest her in a very disrespectful manner. ');
        }
        text(' ');
        if (s.descroll === 3) {
          show(s.girlname, '$girlname');
          text(
            " is startled but fails to foresee your hasty attack when she's pulled down onto the bed and smothered by invasive kisses and a flurry of other disrespectful bodily violations. ",
          );
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.sedpos === 25) {
      text(' ');
      if (s.passionmake === true) {
        text(' ');
        if (s.descroll === 1) {
          html(
            'You place yourself right next to the sobbing girl and start your act by talking tender, uplifting words that you hope will propel her into a less depressed state. <br>' +
              '<br>' +
              "Your embrace is kind and warm, but it's apparent that your intentions go beyond soothing advice when your hands search their way underneath ",
          );
          show(s.girlnames, '$girlnames');
          text(' blanket.');
        }
        text(' ');
        if (s.descroll === 2) {
          text(
            'You use your entire arsenal of niceness and try to sound as compassionate and caring as possible when you begin to comfort and caress ',
          );
          show(s.girlname, '$girlname');
          html(
            '. <br><br>' +
              'You manage to sneak your hand underneath her blanket during your devout attentiveness and give your distraught ',
          );
          if (s.wsex >= 1) {
            text('wife');
          } else {
            text('slave');
          }
          text(
            " a touch that's both respectful and soft. It is however clear that you intend to take this one step further and expect something in return for your goodness. ",
          );
        }
        text(' ');
        if (s.descroll === 3) {
          text('You place yourself on the bed and give ');
          show(s.girlname, '$girlname');
          text(' a friendly, warm hug that you hope will comfort her into a less depressed state.');
        }
        text(' ');
      }
      text(' ');
      if (s.aggromake === true) {
        text(' ');
        if (s.descroll === 1) {
          text('You rush into the guestroom, pull ');
          show(s.girlname, '$girlname');
          text(
            ' up from the bed, and press her against the wall with a brutality that is both painful and unexpected. Your hands are instantly all over her body, feeling and touching their way through her most delicate areas, without showing any respect to her integrity.',
          );
        }
        text(' ');
        if (s.descroll === 2) {
          text('You jump over ');
          show(s.girlname, '$girlname');
          text(
            ' like a predator and begin to kiss, lick, and caress her upper body without any respect for her bodily integrity.',
          );
        }
        text(' ');
        if (s.descroll === 3) {
          text('You place yourself on the bed and grab ');
          show(s.girlnames, '$girlnames');
          text(
            " head. Hungry kisses and invasive licks then soak her upper body before she's able to dive out of the frozen state your molestation initially threw her into.",
          );
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.sedpos === 26) {
      text(' ');
      if (s.passionmake === true) {
        text(' ');
        if (s.descroll === 1) {
          text('You move into the guestroom in a casual and relaxed manner, finally placing yourself behind ');
          show(s.girlname, '$girlname');
          html(
            " who's sitting with her face toward the mirror. Ten seconds later, you've put your hands over her shoulders and kissed her on the head. <br>" +
              '<br>' +
              "Your intentions are clear, but you give her room to avoid the intimate approach if she's not up to it. ",
          );
        }
        text(' ');
        if (s.descroll === 2) {
          text('You move into the guestroom, sweep ');
          show(s.girlname, '$girlname');
          text(' up from the chair, and give her a passionate hug.');
        }
        text(' ');
        if (s.descroll === 3) {
          text('You enter the guestroom in a relaxed manner, move directly over to where ');
          show(s.girlname, '$girlname');
          text(' is sitting, and wrap your arms around her from behind.');
        }
        html('<br><br><strong>You: </strong> ');
        el('em', {}, () => {
          text(' ');
          if (s.descroll3 === 1) {
            text("You're super-hot. I don’t think you really understand that.");
          }
          text(' ');
          if (s.descroll3 === 2) {
            text('My life is all about making you happy. ');
            if (s.masterlove <= 29 || s.scarefactor >= 2) {
              text('I know things could be better, but just… just give me a chance. A chance to try it my way.');
            }
          }
          text(' ');
          if (s.descroll3 === 3) {
            if (s.age <= 19 && s.masterage >= 45) {
              text('Your youth makes this old coot feel 20 years younger! I love having you here.');
            } else {
              text("You're so perfect and so fucking beautiful. I'm a lucky guy.");
            }
          }
          text(' ');
          if (s.descroll3 === 4) {
            if (s.age <= 19 && s.masterage >= 45) {
              text(
                'I know I could be your father, but I love you as a husband. You and me… We could come a long way together. ',
              );
            } else {
              text("Why are you so damn hot? I can't get enough of you.");
            }
          }
          text(' ');
          if (s.descroll3 === 5) {
            text("You're so perfect. And you smell so nice. Like a bed of roses.");
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (s.aggromake === true) {
        text(' ');
        if (s.descroll === 1) {
          text('You let ');
          show(s.girlname, '$girlname');
          text(" know that she's really your ");
          if (s.wsex >= 1) {
            text('wife');
          } else {
            text('slave');
          }
          text(
            ' when you sweep in and grab her body in an ungracious way, before pulling her away from the chair and into your terrifying embrace. ',
          );
        }
        text(' ');
        if (s.descroll === 2) {
          text('You move up behind ');
          show(s.girlname, '$girlname');
          text(' and startle her by grabbing her ');
          if (s.body <= 2) {
            text('small');
          }
          text(
            " breasts in a very unpleasant manner. You're also moaning passionately into her ear as if your groping hands weren't enough to let her know about your lustful intentions. ",
          );
        }
        text(' ');
        if (s.descroll === 3) {
          text('After moving into the guestroom, you surprise ');
          show(s.girlname, '$girlname');
          text(
            " by making a quick, determined grab-and-pull, and she finds herself in your embrace before she's even able to understand what happened.",
          );
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.sedpos === 30) {
      text(' ');
      if (s.passionmake === true) {
        text(' ');
        if (s.descroll === 1) {
          text('You move outside and walk casually over your graveled garden path to where ');
          show(s.girlnames, '$girlnames');
          text(' standing. There, you motion her to enter your embrace with beckoning arms and an ingratiating smile.');
        }
        text(' ');
        if (s.descroll === 2) {
          text('You run over to where ');
          show(s.girlnames, '$girlnames');
          text(' standing and give her a warm, passionate embrace.');
        }
        text(' ');
        if (s.descroll === 3) {
          text('You walk over to ');
          show(s.girlname, '$girlname');
          text(' and give her an unexpected kiss on the forehead.');
        }
        text(' ');
      }
      text(' ');
      if (s.aggromake === true) {
        text(' ');
        if (s.descroll === 1) {
          text('You walk determinedly over to ');
          show(s.girlname, '$girlname');
          text(', grab her by the waist, and push her up against the stone wall. ');
        }
        text(' ');
        if (s.descroll === 2) {
          text('You rush toward ');
          show(s.girlname, '$girlname');
          text(
            " and grab her firmly by the waist. She's then molested by a flurry of invasive kisses that try to pry open her mouth.",
          );
        }
        text(' ');
        if (s.descroll === 3) {
          text('You move outside and sweep ');
          show(s.girlname, '$girlname');
          text(' up in a disrespectful way by grabbing her buttocks and squeezing your hand hard around her neck. ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.sedpos === 40) {
      text(' ');
      if (s.passionmake === true) {
        text(' ');
        if (s.descroll === 1) {
          text('You move up behind ');
          show(s.girlname, '$girlname');
          text(' and inhale the arousing smell of ');
          if (s.age <= 19) {
            text('teenage');
          } else {
            text('female');
          }
          text(
            " sweat, before telling her to pause her workout. She's then instantly embraced by your arms, which leaves her defenseless when you begin to moist her face with a flurry of kisses.",
          );
        }
        text(' ');
        if (s.descroll === 2) {
          text('You walk up in front of ');
          show(s.girlname, '$girlname');
          text(
            ' and give her some admiring words about the workout before gently grabbing her perspiring body and pulling it into your embrace.',
          );
        }
        text(' ');
        if (s.descroll === 3) {
          text('You walk up beside ');
          show(s.girlname, '$girlname');
          text(
            " and give her moist body an appreciative pat on the shoulder. She's then instantly pulled into your embrace and forced to take a passionate kiss right on the lips.",
          );
        }
        text(' ');
      }
      text(' ');
      if (s.aggromake === true) {
        text(' ');
        if (s.descroll === 1) {
          show(s.girlnames, '$girlnames');
          text(
            " sweaty body almost slips out of your grip as you grab her and pull her toward you with forceful determination. You manage to capture your prey, however, and are instantly at work, attacking her delicate areas with a disrespectful invasiveness that's devoid of compassion and love.",
          );
        }
        text(' ');
        if (s.descroll === 2) {
          show(s.girlnames, '$girlnames');
          text(' workout ends abruptly when you grab her sweaty body by the waist and push it up against the wall. ');
        }
        text(' ');
        if (s.descroll === 3) {
          text('You attack ');
          show(s.girlname, '$girlname');
          text(
            " from behind and pull her sweat-laced body into your merciless clutch. She's instantly violated as you begin to kiss and touch her in a very disrespectful way.",
          );
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.sedpos === 41) {
      text('  ');
      if (s.passionmake === true) {
        text(' ');
        if (s.descroll === 1) {
          text('You pick up a strawberry and place yourself next to ');
          show(s.girlname, '$girlname');
          text(
            ', with a gentle hand resting over her shoulders. After a short moment of silence, you present the strawberry to your ',
          );
          if (s.wsex >= 1) {
            text('wife');
          } else {
            text('slave');
          }
          text(' and give her a comforting hug.');
        }
        text(' ');
        if (s.descroll === 2) {
          text('You kneel down in the grass, facing ');
          show(s.girlname, '$girlname');
          text(', and start massaging her weary shoulders while kissing her gently on the head.');
        }
        text(' ');
        if (s.descroll === 3) {
          text('You place yourself behind ');
          show(s.girlname, '$girlname');
          html(' and start rubbing her shoulders, while whispering comforting words into her ear: <br><br>');
          t.ran = random(1, 5);
          html('<strong>You:</strong> ');
          el('em', {}, () => {
            text(' ');
            if (t.ran === 1) {
              text(' ');
              if (s.whipmarks >= 30) {
                text('Hey, ');
                show(s.girlname, '$girlname');
                text(". I know your butt is hurting from all my lashes, but everything's going to be okay. I promise.");
              } else {
                text(
                  'Hey, hush, hush… Don’t sob. I know things are difficult right now. But I promise everything will be better.',
                );
              }
              text(' ');
            }
            text(' ');
            if (t.ran === 2) {
              text(
                "It's okay to take a break. I'm not mad. It's okay to be sad. You have all reason to be. Considering… Anyway, I just wanna tell you that everything's gonna be okay in the end. We'll get through this.",
              );
            }
            text(' ');
            if (t.ran === 3) {
              if (s.whipmarks >= 30) {
                text(
                  "I'm sorry if I've lashed your butt one time too many, but you deserved it. Now, let's turn the page and start over, okay? I'm ready to be nice and loving, if you just let me.",
                );
              } else {
                text('Hey, ');
                show(s.girlname, '$girlname');
                text(
                  ', why are you so sad? Well, I guess I know why… But don’t worry, everything is gonna sort itself out.',
                );
              }
              text(' ');
            }
            text(' ');
            if (t.ran === 4) {
              text("I understand if you're burned out. It's perfectly okay to feel bad like this, even for a ");
              if (s.wsex >= 1) {
                text('wife');
              } else {
                text('slave');
              }
              text(" with duties. I promise you – everything's gonna turn out well in the end. Just…  Trust me. Okay?");
            }
            text(' ');
            if (t.ran === 5) {
              text(
                "Why the sad face? You got the world's greatest job! Being out here in a fancy Redhaven garden. Anyway… You look like you could need a massage?",
              );
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.aggromake === true) {
        text(' ');
        if (s.descroll === 1) {
          text(
            'You move over to the depressed girl, pull her up from the chair and push her up against the cold stone wall. There, you begin to invade ',
          );
          show(s.girlnames, '$girlnames');
          text(' body with groping hands, while licking and sucking her shivering neck with a selfless hunger.');
        }
        text(' ');
        if (s.descroll === 2) {
          text('You run over to ');
          show(s.girlname, '$girlname');
          text(
            ", pull her up from the chair and force her into your invasive embrace. There, while locked like an octopus's prey, you begin to harass the girl with your slimy tongue and groping hands.",
          );
        }
        text(' ');
        if (s.descroll === 3) {
          text('You move over to ');
          show(s.girlname, '$girlname');
          text(
            ' and force her chin up with your hand. After giving her a second-long glare of domination, you pull her up and push her against the cold stone wall, where you begin to invade her shivering body with hungry hands.',
          );
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.sedpos === 42) {
      text('  ');
      if (s.passionmake === true) {
        text(' ');
        if (s.descroll === 1) {
          text('You catch up with ');
          show(s.girlname, '$girlname');
          text(' between two cucumber beds and stop her with a warm hug.');
        }
        text(' ');
        if (s.descroll === 2) {
          text('You approach ');
          show(s.girlname, '$girlname');
          text(' from behind and envelop her warm body with a caring hug.');
        }
        text(' ');
        if (s.descroll === 3) {
          text('You move up to ');
          show(s.girlname, '$girlname');
          text(
            ' with a genuine smile and give her a warm hug, while standing between two flowering Huccah-bean plants.',
          );
        }
        text(' ');
      }
      text(' ');
      if (s.aggromake === true) {
        text(' ');
        if (s.descroll === 1) {
          show(s.girlnames, '$girlnames');
          text(
            ' moving about gets an abrupt end when you run up behind her and force her down on the grass, where you start groping her body with invasive hands that doesn’t show any respect to her bodily integrity.',
          );
        }
        text(' ');
        if (s.descroll === 2) {
          text('You approach ');
          show(s.girlname, '$girlname');
          text(
            ' from behind and take the girl by surprise when you swing her around and force her into your invasive embrace.',
          );
        }
        text(' ');
        if (s.descroll === 3) {
          text('You stop ');
          show(s.girlname, '$girlname');
          text(
            " between two Hucca-bean plants and pull her violently into your embrace – which is far from warm. Your invasive hands are instantly all over her body, searching their way to her private areas, like you're eating fresh strawberries from a bucket.",
          );
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.sedpos === 99) {
      text('  ');
      if (s.passionmake === true) {
        text(' ');
        if (s.descroll === 1) {
          text('Yo. ');
        }
        text(' ');
        if (s.descroll === 2) {
          text('You ');
        }
        text(' ');
        if (s.descroll === 3) {
          text('You. ');
        }
        text(' ');
      }
      text(' ');
      if (s.aggromake === true) {
        text(' ');
        if (s.descroll === 1) {
          show(s.girlnames, '$girlnames');
          text(' sw. ');
        }
        text(' ');
        if (s.descroll === 2) {
          text('$. ');
        }
        text(' ');
        if (s.descroll === 3) {
          text('Yo');
        }
        text(' ');
      }
      text(' ');
    }
    s.skillroll = random(1, 100);
    html('<br><br>');
    if (s.girlid === 13 && s.masterlove <= 59 && s.willpower >= 10) {
      text('  ');
      if (s.passionmake === true) {
        text(' ');
        t.cat = true;
        text(' ');
        if (t.ran === 1) {
          text(' Your ');
          if (s.wsex >= 1) {
            text('wife');
          } else {
            text('slave');
          }
          text(' giggles, looking back at you with a smile. ');
        }
        text(' ');
        if (t.ran === 2) {
          text('Caitlin blushes and covers her mouth with her hand, partially concealing a smile.');
        }
        text(' ');
        if (t.ran === 3) {
          text('Caitlin bows her head, her cheeks flush.');
        }
        text(' ');
        if (t.ran === 4) {
          text('Your ');
          if (s.wsex >= 1) {
            text('wife');
          } else {
            text('slave');
          }
          text(' smiles, then reaches out and takes your hand in hers.');
        }
        text(' ');
        if (t.ran === 5) {
          text('Caitlin looks at you with a distant but dutiful gaze.');
        }
        html('<br><br><strong>Caitlin:</strong> ');
        el('em', {}, () => {
          text(' ');
          if (t.ran === 1) {
            text(
              ' That’s fun – thank you, Master! I really mean it... Obviously I’m in no position to give anyone relationship advice, especially you, but I think there are plenty of girls in the city who would find you charming,” Caitlin says. “Now, come on, tell me what you need to satisfy your sexual urges!',
            );
          }
          text(' ');
          if (t.ran === 2) {
            text(' Oh, Master, you are so sweet, really! But I’m not your girlfriend – I’m your ');
            if (s.wsex >= 1) {
              text('wife');
            } else {
              text('slave');
            }
            text('. It’s my job to accommodate your needs with my body. Just tell me what you want me to do.');
          }
          text(' ');
          if (t.ran === 3) {
            text(
              ' I don’t think most people see it, but you can actually be really romantic when you want to… It’s sweet, honestly – but you don’t need to do it with me. My body is always available to you. Just tell me what you want.',
            );
          }
          text(' ');
          if (t.ran === 4) {
            text(
              ' I appreciate that, Master – I really do, but you don’t need to impress me if you want to have sex,” says Caitlin. “You just need to treat me well, and you have. Now, let’s go to your bedroom and you can show me how to make you feel good.',
            );
          }
          text(' ');
          if (t.ran === 5) {
            text(
              ' Master, someday you’re going to make some lucky girl very happy with that silver tongue of yours, but you should save it for her. I don’t need that from you… All I need is for you tell me what will get you off, okay? Let me help you feel good, like I promised I would. ',
            );
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (s.aggromake === true) {
        html(
          ' Something venomous ignites inside Caitlin, who pushes you away almost instantly. <br><br><strong>' +
            'Caitlin:</strong> ',
        );
        el('em', {}, () => {
          text(' ');
          if (t.ran === 1) {
            text(
              ' I’m going to stop you right there, mister. My answer is, ‘Fuck you!’ Can I make that any more clear for you? No. Good! I’m going to go back to work now, asshole. ',
            );
          }
          text(' ');
          if (t.ran === 2) {
            text(
              ' Maybe that approach works with cheap whores and sex slaves, but I’m neither, you bastard. I’ll only honor our agreement if you treat me with respect. Until you remember that, you can fuck off, as far as I’m concerned. ',
            );
          }
          text(' ');
          if (t.ran === 3) {
            text(
              ' Fuck you, asshole! I’m no gold walker who is going to take that abuse and spread my legs for a few coins. Now, leave me the fuck alone! Got it!? ',
            );
          }
          text(' ');
          if (t.ran === 4) {
            text(
              ' Are you fucking kidding me!? I offer you my body, any time you want, if you will simply show me a little respect – and somehow you think this approach is going to get you what you want? Well, you guessed wrong, asshole.',
            );
          }
          text(' ');
          if (t.ran === 5) {
            text(
              ' Tell me this, asshole: Has this approach ever actually worked for you with a live human female who didn’t require payment in advance? Honestly, I feel sorry for you. You’re so emotionally stunted that you actually think this kind of behavior is attractive? Good luck with that. ',
            );
          }
          text(' ');
        });
        html(
          "<br><br> Catilin's <strong>WILLPOWER (+1)</strong> and <strong>Defiance (+2)</strong>" +
            ' have increased! Her <strong>Affection (-5)</strong> toward you has also decreased! ',
        );
        t.cat = true;
        text(' ');
        s.arousal = -3;
        text(' ');
        s.willpower += 1;
        text(' ');
        s.defcount += 2;
        text(' ');
        s.masterlove -= 5;
        text(' ');
        s.scarefactor += 2;
        text(' ');
      }
      html(
        '<br><br><strong><em>' +
          'Caitlin will only respond to, or allow, seduction attempts if her WILLPOWER is below 10, her Corruption is above 39 or if her Affection toward you is Amiable or higher. <br>' +
          '<br>' +
          "Note that you need to finish Caitlin's quest in order to raise her affection above Friendly!</em>" +
          '</strong> ',
      );
    } else {
      text(' ');
      if (s.aggromake === true) {
        text('  ');
        include('MainThreatEngine');
        text(' ');
        if (s.chance >= 1 && setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39 && s.willpower >= 1) {
          text(' ');
          if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 12) {
            text(' ');
            if (s.descroll2 === 1) {
              text(
                'Your dominant approach succeeds in scaring the girl into submission. Instead of aggressive resistance, you’re met by a terrified stare, frightful about what more you might have in store for her. ',
              );
            }
            text(' ');
            if (s.descroll2 === 2) {
              text(
                'The girl freezes from fear but makes no objections other than pulling her shoulders up to defend herself, just in case you’d try something even more aggressive for your next move.',
              );
            }
            text(' ');
            if (s.descroll2 === 3) {
              text(
                'Fear instantly petrifies the girl, who makes no objections to your aggressive approach other than giving you a stare of fright and disapproval.',
              );
            }
            text(' ');
            if (s.descroll2 === 4) {
              text("Your aggressive approach shakes the girl but she's unable to object it physically.");
            }
            text(' ');
            if (s.descroll <= 2) {
              html('<br><br>');
              if (s.willpower <= 19) {
                s.descroll3 += 1;
              }
              if (s.willpower <= 29) {
                s.descroll3 += 1;
              }
              if (s.willpower >= 40) {
                s.descroll3 -= 1;
              }
              if (s.willpower >= 60) {
                s.descroll3 -= 1;
              }
              if (s.masterlove >= 40) {
                s.descroll3 += 1;
              }
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              text(' ');
              el('em', {}, () => {
                text(' ');
                if (s.descroll3 <= -1) {
                  text('Stop it, asshole! What are you doing?');
                }
                text(' ');
                if (s.descroll3 === 0) {
                  text('What… what the hell are you trying to do with me?');
                }
                text(' ');
                if (s.descroll3 === 1) {
                  text('Eh… Please… No, what are you doing? Stop it!');
                }
                text(' ');
                if (s.descroll3 === 2) {
                  text('No, please don’t hurt me!');
                }
                text(' ');
                if (s.descroll3 === 3) {
                  text('Please, just stop this! No…');
                }
                text(' ');
                if (s.descroll3 === 4) {
                  text('No… Please… It… It hurts…');
                }
                text(' ');
                if (s.descroll3 === 5) {
                  text('Please, you’re hurting me!');
                }
                text(' ');
                if (s.descroll3 >= 6) {
                  text('What are you doing? Please… Don’t hurt me, ');
                  show(s.callname, '$callname');
                  text('!');
                }
                text(' ');
                if (s.happiness <= 9) {
                  text(' (Sobbing)');
                }
                text(' ');
              });
              text(' ');
            }
            text(' ');
            if (s.descroll2 >= 3 && s.seddown !== true) {
              html('<br><br>');
              el('b', {}, () => {
                el('em', {}, () => {
                  html('You <div class="green">succeed</div> in dominating ');
                  show(s.girlname, '$girlname');
                  html('. Her <strong>WILLPOWER (-2)</strong> has decreased!');
                });
              });
              text(' ');
              s.willpower -= 2;
              text(' ');
              s.seddown = true;
              text(' ');
            }
            text(' ');
            if (s.afraid <= 6) {
              html('<br><br> You have increased ');
              show(s.girlnames, '$girlnames');
              html(' <strong>Fear (+1)</strong>! ');
              s.afraid += 1;
              text(' ');
            }
            text(' ');
            s.masterlove -= 2;
            text(' ');
            s.pain += 1;
            text(' ');
            s.humiliation += 2;
            text(' ');
            s.scarefactor += 1;
            text(' ');
          }
          text('  ');
          if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) >= 13) {
            t.raanaRealCorrGuard109_7 = !setup.raanaLaraPendingV1699(t.npc) || s.likesadist >= 13;
            text(' ');
            if (s.descroll2 === 1) {
              text(
                " She remains stiff and uneasy, but you notice something inside her that’s turned on by your dominant act - maybe a feeling, a tremor, or an animalistic lust that she can't control.",
              );
            }
            text(' ');
            if (s.descroll2 === 2) {
              text(
                " She's distraught, screaming and yelping, but the feelings of compliance in her body give you another response - that she's perhaps not finding this all too bad after all. There's an awkward sense of arousal that she doesn't know how to handle.",
              );
              s.arousal += 1;
            }
            text(' ');
            if (s.descroll2 === 3) {
              text(
                " She meets your approach with casual resistance, like there's something inside her that turned off the physical strength you know the girl could muster if she would think she's in real danger. ",
              );
            }
            text(' ');
            if (s.descroll2 === 4) {
              text(
                ' Your approach succeeds in dominating the girl, and you even detect a faint notion of arousal in her body. However, as you turn the violence up a notch, ',
              );
              show(s.girlnames, '$girlnames');
              html(' survival instincts kick in, and she screams out:  <br><br>');
              if (s.willpower <= 19) {
                s.descroll3 += 1;
              }
              if (s.willpower <= 29) {
                s.descroll3 += 1;
              }
              if (s.willpower >= 40) {
                s.descroll3 -= 1;
              }
              if (s.willpower >= 60) {
                s.descroll3 -= 1;
              }
              if (s.masterlove >= 40) {
                s.descroll3 += 1;
              }
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              text(' ');
              el('em', {}, () => {
                text(' ');
                if (s.descroll3 <= 1) {
                  text('What the hell are you doing? Get your hands off me, please!');
                }
                text(' ');
                if (s.descroll3 === 2) {
                  text('Hey, stop it! This is insane! What the hell do you think you’re doing?');
                }
                text(' ');
                if (s.descroll3 === 3) {
                  text('Please, just stop it! That’s really low, man!');
                }
                text(' ');
                if (s.descroll3 === 4) {
                  text('No! (Sobbing) Please, I don’t want you to hurt me!');
                }
                text(' ');
                if (s.descroll3 >= 5) {
                  text('Let go of me, please!');
                }
                text(' ');
              });
              html('<br><br>');
              show(s.girlnames, '$girlnames');
              html(
                ' brooding feelings for submissive sex have made her confused, which causes her <b>WILLPOWER </b>' +
                  ' to decrease by a small amount.  ',
              );
            }
            text(' ');
            if (s.descroll2 <= 3) {
              html('<br><br>');
              show(s.girlname, '$girlname');
              html(
                ' remains unresponsive. The incident has increased her love for <b>submissive sex</b>' +
                  ' by a slight degree. Her <b>WILLPOWER</b> has also decreased. ',
              );
              if (t.raanaRealCorrGuard109_7) {
                s.likesadist += 1;
              }
              text(' ');
            }
            text(' ');
            s.willpower -= 1;
            text(' ');
            s.pain += 1;
            text(' ');
            s.humiliation += 2;
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.chance <= 0 && setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39 && s.willpower >= 1) {
          text(' ');
          if (s.descroll2 === 1) {
            text(
              'Your dominant approach is not well-received by the girl, who pushes you away. Defiance and anger seeps out from her eyes as she screams:',
            );
          }
          text(' ');
          if (s.descroll2 === 2) {
            text('Your approach is not enough to dominate the girl, who becomes more angry than afraid.');
          }
          text(' ');
          if (s.descroll2 === 3) {
            text('She acts immediately by pushing you away and moving a few steps back, glaring at you angrily:');
          }
          text(' ');
          if (s.descroll2 === 4) {
            text(
              'A wall of defiance and anger greets your approach with stout resistance. The girl pushes you away and hurries into a more defendable position. Tears fill her eyes as she cries out:',
            );
          }
          html('<br><br>');
          if (s.willpower <= 19) {
            s.descroll3 += 1;
          }
          if (s.willpower <= 29) {
            s.descroll3 += 1;
          }
          if (s.willpower >= 40) {
            s.descroll3 -= 1;
          }
          if (s.willpower >= 60) {
            s.descroll3 -= 1;
          }
          if (s.masterlove >= 40) {
            s.descroll3 += 1;
          }
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (s.descroll3 <= -1) {
              text('Fuck you! Get away from me!');
            }
            text(' ');
            if (s.descroll3 === 0) {
              text('Get your fucking hands off me, asshole!');
            }
            text(' ');
            if (s.descroll3 === 1) {
              text('I don’t want your filthy hands on my body! Leave me the fuck alone, asshole!');
            }
            text(' ');
            if (s.descroll3 === 2) {
              text('What the hell do you think you’re doing? Get your hands off me!');
            }
            text(' ');
            if (s.descroll3 === 3) {
              if (s.age >= 20) {
                text('Stop it! Stop terrorizing me like this!');
              } else {
                text("Please, stop! I'm just a young girl, you shouldn’t treat me like that!");
              }
            }
            text(' ');
            if (s.descroll3 === 4) {
              text('What are you doing? I’m not interested, okay?');
            }
            text(' ');
            if (s.descroll3 === 5) {
              text('Please, you’re hurting me! What are you doing?');
            }
            text(' ');
            if (s.descroll3 >= 6) {
              text('What are you doing? Please, just stop it. I… I’m not interested, okay?');
            }
            text(' ');
          });
          html('<br><br>');
          el('b', {}, () => {
            el('em', {}, () => {
              text('You fail to dominate ');
              show(s.girlname, '$girlname');
              text('. She’s turned off by your aggressiveness, which has also decreased her affection toward you!');
            });
          });
          text('  ');
          s.masterlove -= 3;
          text(' ');
          s.arousal -= 1;
          text(' ');
          s.scarefactor += 2;
          text(' ');
          s.pain += 1;
          text(' ');
          s.humiliation += 2;
          text(' ');
        }
        text(' ');
        if (s.willpower <= 0 && setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39) {
          text(' ');
          if (s.descroll2 === 1) {
            text(
              'However, the girl is an obedient sex slave and shows no objections at all when you brutalize her with your manners.',
            );
          }
          text(' ');
          if (s.descroll2 === 2) {
            text(
              "However, there's no defiance or resistance at all. You feel only compliance and servitude as you have your way with her body.",
            );
          }
          text(' ');
          if (s.descroll2 === 3) {
            text(
              'The girl shows no objections to your rough manners. She’s totally devoted to her master and responds by relaxing her ',
            );
            if (s.age <= 18) {
              text('young');
            }
            text(' body as you begin to dominate it. ');
          }
          text(' ');
          if (s.descroll2 === 4) {
            text(
              'The girl’s obedience is absolute. She greets your brutal manners without doing any notions of resistance, telling you that her body is yours to use as you please. ',
            );
          }
          text(' ');
          if (s.descroll2 >= 3) {
            html('<br><br>');
            el('b', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text(' ');
              if (s.descroll3 <= 1) {
                text('How… how can I serve you, ');
                show(s.callname, '$callname');
                text('? Ooww… You… You enjoy taking me like this?');
              }
              text(' ');
              if (s.descroll3 === 2) {
                text('How do you want me, ');
                show(s.callname, '$callname');
                text('? My… Oww… My body is ready to satisfy you.');
              }
              text(' ');
              if (s.descroll3 === 3) {
                text('Your… Oww… Your ');
                if (s.wsex >= 1) {
                  text('wife');
                } else {
                  text('slave');
                }
                text(' is ready to do whatever you wish, ');
                show(s.callname, '$callname');
                text('.');
              }
              text(' ');
              if (s.descroll3 === 4) {
                text('(Sobbing) I’m… I’m ready to do as you command me, ');
                show(s.callname, '$callname');
                text('. You want me down on all fours? Oow…');
              }
              text(' ');
              if (s.descroll3 >= 5) {
                text('(Panting) What… How… How do you want me, ');
                show(s.callname, '$callname');
                text('? You want me to start by giving you a blowjob? You want to… Oww… ass-fuck me?');
              }
              text(' ');
            });
            text(' ');
          }
          text(' ');
          s.chance -= 30;
          text(' ');
          if (s.chance >= 1) {
            s.arousal += 1;
          }
          text(' ');
          if (s.chance <= 0) {
            s.arousal -= 2;
          }
          text(' ');
        }
        text(' ');
        if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) >= 40) {
          text(' ');
          if (s.descroll2 === 1) {
            text(
              "The girl greets your brutal manners with pure arousal, and she wraps herself around you with trembling excitement, hoping you'll continue abusing her. ",
            );
          }
          text(' ');
          if (s.descroll2 === 2) {
            text(
              "The girl gasps in response to the unexpected brutality, but it's quickly exchanged by aroused moans, as she greets your roughness with open arms.",
            );
          }
          text(' ');
          if (s.descroll2 >= 3) {
            text(
              'The girl shivers from nervousness but is obviously enticed by your rough manners and embraces them wholeheartedly.',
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
            if (s.descroll3 <= 1) {
              text('Oh, yeees! Please, I’ve been a naughty girl and I need to be taught a lesson!');
            }
            text(' ');
            if (s.descroll3 === 2) {
              text('Oh yes! Ravage me! Please, do with me as you please!');
            }
            text(' ');
            if (s.descroll3 === 3) {
              text('Please, ');
              show(s.callname, '$callname');
              text(', brutalize me! Eat me! Ravage my body!');
            }
            text(' ');
            if (s.descroll3 === 4) {
              text('Yeah… please, ');
              show(s.callname, '$callname');
              text(', I’m ready for you.');
            }
            text(' ');
            if (s.descroll3 >= 5) {
              text('Mmm… You want to fuck me, ');
              show(s.callname, '$callname');
              text('? You want my body? Please, hurt me! Fuck me until I scream!');
            }
            text(' ');
          });
          text(' ');
          s.arousal += 2;
          text(' ');
          s.humiliation += 1;
          text(' ');
          s.pain += 1;
          text(' ');
        }
        text(' ');
        s.aggromake = false;
        text(' ');
      }
      text(' ');
      if (s.passionmake === true) {
        text(' ');
        include('MainAffectEngine');
        text(' ');
        if (s.chance >= 1) {
          text(' ');
          t.charm = true;
          text(' ');
          include('Success');
          html('<br><br>');
          if (s.masterlove <= 19) {
            s.descroll2 -= 1;
          }
          if (s.masterlove <= 29) {
            s.descroll2 -= 2;
          }
          if (s.masterlove <= 39) {
            s.descroll2 -= 1;
          }
          if (s.masterlove >= 40 || s.arousal >= 3 || setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) >= 40) {
            text(' ');
            s.descroll2 += 1;
          }
          if (s.descroll2 <= 0) {
            text(
              'You succeed in calming the girl with your sympathetic nature, but there’s still an aura of uneasiness around her. ',
            );
          }
          text(' ');
          if (s.descroll2 === 1) {
            text('Your sympathetic nature succeeds in calming the girl, who gives you a genuine smile in return. ');
          }
          text(' ');
          if (s.descroll2 === 2) {
            text(
              ' The girl is genuinely happy over your sympathetic nature and succumbs to the pleasant atmosphere you create with your manners. ',
            );
          }
          text(' ');
          if (s.descroll2 === 3) {
            text(
              ' The girl’s face breaks out in a bout of real affection. She smiles and puts her head against your shoulder. ',
            );
          }
          text(' ');
          if (s.descroll2 === 4) {
            text('The girl embraces your sympathetic nature whole-heartedly and gives you a hug back.');
          }
          text(' ');
          if (s.descroll2 >= 5) {
            text(' The girl smiles suggestively in return and responds by giving you a warm hug. ');
            if (s.arousal >= 1 && s.scarefactor <= 1 && s.masterlove >= 10) {
              text('Her eager facial expression tells you that she wouldn’t mind taking this one step further.');
            }
          }
          text(' ');
          if (s.descroll2 >= 5) {
            html('<br><br>');
            el('b', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text(' ');
              if (s.happiness >= 10) {
                text(' ');
                if (s.descroll3 === 1) {
                  text('Oww, you’re so kind to me… I really, really like you!');
                }
                text(' ');
                if (s.descroll3 === 2) {
                  text('Yeah… Are you gonna do something naughty with me?');
                }
                text(' ');
                if (s.descroll3 === 3) {
                  text('MMh… I really like the feeling of your warm body against mine…');
                }
                text(' ');
                if (s.descroll3 === 4) {
                  text('Wow! What are you up to, mister? (Smile and laughs)');
                }
                text(' ');
                if (s.descroll3 === 5) {
                  text('(Smile) Wow, what’s this? What do you wanna do with me?');
                }
                text(' ');
              } else {
                text(' ');
                if (s.descroll3 === 1) {
                  text(
                    "Oww, you’re so kind to me… I really like you! Sorry if I'm depressed… But I guess you know why.",
                  );
                }
                text(' ');
                if (s.descroll3 === 2) {
                  text("Yeah… Ow… Sorry if I'm a bit low. ");
                }
                text(' ');
                if (s.descroll3 === 3) {
                  text("Hello (smile). Sorry if I'm not particularly efficient today… You know why, probably.");
                }
                text(' ');
                if (s.descroll3 === 4) {
                  text('What are you up to? (tired smile)');
                }
                text(' ');
                if (s.descroll3 === 5) {
                  text(
                    "Hey, this is nice… But I'm feeling a bit low… But don’t think it's because I'm mad just if I seem… distant. Okay?",
                  );
                }
                text(' ');
              }
              text(' ');
            });
            text(' ');
          }
          text(' ');
          s.happiness += 1;
          text(' ');
          s.arousal += 1;
          text(' ');
          s.masterlove += 1;
          text(' ');
        }
        text(' ');
        if (s.chance <= 0 && s.willpower >= 6) {
          text(' ');
          t.charm = true;
          text(' ');
          include('Fail');
          html('<br><br>');
          if (s.descroll2 === 1) {
            text(
              'The girl remains stiff and unresponsive. It’s obvious that she’s not on the same level as you right now when it comes to accepting intimacy.',
            );
          }
          text(' ');
          if (s.descroll2 === 2) {
            text(
              'The girl answers your endeavor with an awkward silence and shows no willingness to give an intimate reaction back in return. ',
            );
            if (
              s.masterage >= 46 &&
              s.age <= 19 &&
              s.masterlove <= 39 &&
              s.daysa <= 9 &&
              setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 19
            ) {
              text('You suspect that a girl ');
              show(s.girlnames, '$girlnames');
              text(' age, a teenager, doesn’t find it very amusing having an old man approaching her like this.');
            }
            text(' ');
          }
          text(' ');
          if (s.descroll2 === 3) {
            text(
              ' The girl turns stiff and unresponsive, despite your careful actions, which have created an awkwardness rather than the pleasantness you thought they would. ',
            );
            if (
              s.masterage >= 46 &&
              s.age <= 19 &&
              s.masterlove <= 39 &&
              s.daysa <= 9 &&
              setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 19
            ) {
              text('The fact that an old guy like you has a sexual interest in ');
              show(s.girlname, '$girlname');
              text(", who's merely a teenager, doesn’t help with the situation either.");
            }
            text(' ');
          }
          text(' ');
          if (s.descroll2 === 4) {
            text(
              'The girl shows no affection at all. She’s stiff and unresponsive. The atmosphere around her creates an awkward silence that demotes your gentle actions to nothing.',
            );
          }
          text(' ');
          s.arousal -= 1;
          text(' ');
        }
        text(' ');
        if (s.chance <= 0 && s.willpower <= 5) {
          text(' ');
          t.charm = true;
          text(' ');
          include('Fail');
          html('<br><br>');
          if (s.descroll2 === 1) {
            text(
              ' The girl’s eyes tell you she’s not really pleased by your approach, but her obedience makes her answer it with a positive attitude, and she hugs you back in response. ',
            );
          }
          text(' ');
          if (s.descroll2 === 2) {
            text(
              ' The girl’s response is seemingly warm and accepting, but there’s something that’s not right - it might be her shivers, her empty eyes, or the fake smile. She’s not liking this but is still obedient enough to give you what you expect from a slave that doesn’t own her body. ',
            );
          }
          text(' ');
          if (s.descroll2 === 3) {
            text(
              ' The girl hugs you back, but the tension in her arms and the fake smile in her face reveal that she’s not turned on by your intimacy. ',
            );
          }
          text(' ');
          if (s.descroll2 === 4) {
            text(
              ' The girl gives herself entirely and shows no objection toward your intimacy. But there’s a brooding sense of rigidness somewhere inside ',
            );
            show(s.girlname, '$girlname');
            text('. You suspect that she’s doing this out of obedience and not out of real affection. ');
          }
          text(' ');
          s.stress += 1;
          text(' ');
          s.humiliation += 1;
          text(' ');
          s.arousal -= 1;
          text(' ');
        }
        text(' ');
        s.passionmake = false;
        text(' ');
      }
      text(' ');
    }
    text('  ');
  }
  text(' ');
}
