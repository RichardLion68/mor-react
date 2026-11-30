// Migrated from Twine passage "AnalVirginreactions".
import { el, html, include, random, s, show, t, text } from '../../api';

export const meta = { name: 'AnalVirginreactions', tags: [] };

export default function p_AnalVirginreactions() {
  s.skillroll = random(1, 100);
  text(' ');
  s.descroll = random(1, 5);
  text(' ');
  s.descroll2 = random(1, 5);
  text(' ');
  t.mani = true;
  text(' ');
  s.chance = s.manipulate;
  text(' ');
  s.chance -= s.skillroll;
  text('  ');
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
  text(' ');
  s.chance -= s.willpower;
  text(' ');
  if (s.willpower <= 0) {
    s.chance += 120;
  }
  text(' ');
  if (s.arousal <= -8) {
    s.chance -= 8;
  }
  text(' ');
  if (s.arousal <= -7) {
    s.chance -= 5;
  }
  text(' ');
  if (s.arousal <= -5) {
    s.chance -= 5;
  }
  text(' ');
  if (s.arousal <= -3) {
    s.chance -= 7;
  }
  text(' ');
  if (s.arousal <= -1) {
    s.chance -= 8;
  }
  text(' ');
  if (s.arousal >= 1) {
    s.chance += 8;
  }
  text(' ');
  if (s.arousal >= 2) {
    s.chance += 5;
  }
  text(' ');
  if (s.arousal >= 4) {
    s.chance += 5;
  }
  text(' ');
  if (s.arousal >= 6) {
    s.chance += 5;
  }
  text(' ');
  if (s.arousal >= 8) {
    s.chance += 12;
  }
  text(' ');
  if (s.domsuggest === true && s.willpower <= 29) {
    text(' ');
    s.chance += 10;
    text(' ');
  }
  text(' ');
  if (s.domsuggest === true && s.willpower >= 40) {
    text(' ');
    s.chance -= 20;
    text(' ');
  }
  text(' ');
  if (s.cock >= 3) {
    text(' ');
    s.chance -= 10;
    text(' ');
  }
  text(' ');
  if (t.npc.girlid === 54 && t.npc.status !== 10) {
    s.chance -= 70;
  }
  text(' ');
  s.chance += s.likesadist;
  text(' ');
  if (s.masterlove > 59) {
    text(' ');
    s.chance += 15;
  }
  text(' ');
  if (s.masterlove > 75) {
    text(' ');
    s.chance += 25;
  }
  text(' ');
  if (s.masterlove > 90) {
    text(' ');
    s.chance += 25;
  }
  text(' ');
  if (s.happiness > 69) {
    text(' ');
    s.chance += 6;
    text(' ');
  }
  text(' ');
  if (s.happiness > 89) {
    s.chance += 10;
    text(' ');
  }
  text(' ');
  if (s.chance >= 1) {
    s.takevirgin = true;
  }
  text(' ');
  if (s.chance <= 0) {
    s.takevirgin = false;
  }
  text(' ');
  if (s.suggestdone === false) {
    el('center', {}, () => {
      html('<strong>NOTE!</strong><br>');
      show(s.girlname, '$girlname');
      text(' is still an anal virgin!');
    });
    html('<br><br> In what manner do you propose your intention to introduce her to anal sex? ');
  }
  text(' ');
  if (s.suggestcon === false) {
    text(' ');
    if (s.domsuggest === true) {
      text(' ');
      if (s.descroll === 1) {
        html('<strong>You:</strong> ');
        el('em', {}, () => {
          text('Hey. ');
          show(s.girlname, '$girlname');
          text(
            '. It’s time to crack your little butthole! Stick your ass out really good so I can show you a completely new world of perversion!',
          );
        });
      }
      text(' ');
      if (s.descroll === 2) {
        html(
          '<strong>You:</strong> <em>' +
            "I feel like taking your ass! It's been wigglin' around way too long. It needs to know who's the master around here.</em>",
        );
      }
      text(' ');
      if (s.descroll === 3) {
        html(
          '<strong>You:</strong> <em>' +
            "It's time for your innocent little ass to taste a real manhood. Follow me!</em>",
        );
      }
      text(' ');
      if (s.descroll === 4) {
        html(
          '<strong>You:</strong> <em>' +
            "It's time, girl. I’m gonna take your virginity. In your cute, little ass!</em>",
        );
      }
      text(' ');
      if (s.descroll === 5) {
        html(
          '<strong>You:</strong> <em>' +
            "It's time to pluck that virginity from your ass! Follow me. This is gonna hurt.</em>",
        );
      }
      text(' ');
    }
    text(' ');
    if (s.normsuggest) {
      text(' ');
      if (s.descroll === 1) {
        html(
          '<strong>You:</strong> <em>' +
            'Hey, you want me to show you how anal sex feels like? I’ll be really careful. I promise.</em>',
        );
      }
      text(' ');
      if (s.descroll === 2) {
        html(
          '<strong>You:</strong> <em>' +
            'Maybe you want me to show you how anal sex feels like? I promise I’ll make it really nice for you.</em>',
        );
      }
      text(' ');
      if (s.descroll === 3) {
        html(
          '<strong>You:</strong> <em>' +
            'Every girl has to know how it feels like to take a cock in her ass! Please let me show you! It can be really… pleasurable. I promise.</em>',
        );
      }
      text(' ');
      if (s.descroll === 4) {
        html(
          '<strong>You:</strong> <em>' +
            "I think it’s time for me to show you how a really nice session of butt sex feels like. I’m a professional. I promise I'll show you in a nice, arousing way!</em>",
        );
      }
      text(' ');
      if (s.descroll === 5) {
        html(
          '<strong>You:</strong> <em>' +
            'I think I’m just the right man to show you how anal sex feels like. What do you say?</em>',
        );
      }
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.suggestdone === true) {
    html('<br><br>');
    if (s.chance >= 1) {
      text(' ');
      include('Success');
      html('<br><br>');
      if (s.willpower <= 0) {
        html(' Your obedient slave doesn’t object at all when your proposal sinks in. <br><br>');
        if (s.descroll2 === 1) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(
            ' <em>' +
              'My… my ass is yours master. If you think it’s time, I’ll be a good girl and bend over for you.</em>',
          );
        }
        text(' ');
        if (s.descroll2 === 2) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text('Of course, ');
            show(s.callname, '$callname');
            text(
              ". But please, please, try and be gentle to me. It's a very delicate… area of my body (nervous smile). ",
            );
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
            text('I… I… I’ll make my ass ready for you, ');
            show(s.callname, '$callname');
            text('. Just gonna apply some extra lube.');
          });
        }
        text(' ');
        if (s.descroll2 === 4) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text("I'm ready, ");
            show(s.callname, '$callname');
            text(
              '. And… I’m so thankful that you want to… want to take my virginity (faint sobbing). It is my duty to offer myself to you – in all ways possible.',
            );
          });
        }
        text(' ');
        if (s.descroll2 === 5) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text('Yes, ');
            show(s.callname, '$callname');
            text('. I’m… I think I’m… I mean, I know I’m ready to take your cock in my ass, Sir.');
          });
        }
        text(' ');
      }
      text(' ');
      if (s.willpower >= 1 && s.willpower <= 39) {
        html(' The girl hesitates for a couple of moments but eventually accepts your proposal. <br><br>');
        if (s.girlid === 54) {
          html(' <strong>Rhea:</strong> ');
          el('em', {}, () => {
            text('You are my guide, brother ');
            show(s.pcFirstName, '$pcFirstName');
            text(". If you deem it to be… God's will, I accept.");
          });
          text(' ');
        } else if (t.npc.girlid === 56) {
          html(
            '<strong>Kateryna:</strong> <em>' +
              "My… my ass? Okay. Anal sex is so exotic… But I guess it's time… Be VERY gentle, though.</em> ",
          );
        } else {
          text(' ');
          if (s.descroll2 === 1) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text('Well, alright, ');
              show(s.callname, '$callname');
              text(', I’ll do it. I’ll spread my ass for you, but you have to promise to be careful!');
            });
          }
          text(' ');
          if (s.descroll2 === 2) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Alright, I’ll do it. I’ll let you take me in the ass.</em>');
          }
          text(' ');
          if (s.descroll2 === 3) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>I’ve saved myself for this. I guess it’s time. But you have to promise to be careful!</em>');
          }
          text(' ');
          if (s.descroll2 === 4) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Well alright, I’ll let you do it!</em>');
          }
          text(' ');
          if (s.descroll2 === 5) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Okay, I’ll let you do it, but please, promise to be really careful.</em>');
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.willpower >= 40 && s.willpower <= 79) {
        html(' The girl gives it a long thought before finally accepting your proposal. <br><br>');
        if (t.npc.girlid === 42) {
          text(' ');
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            if (t.npc.likesadist >= 60) {
              text("Okay. Actually, I've been looking forward to this. Fuck me really hard, ");
              show(s.callname, '$callname');
              text('. Make me feel it!');
            } else {
              if (s.cock >= 3) {
                text(
                  "Okay. We might as well do it. Even if I hardly believe that… thing of yours can penetrate me. I'm really tight!",
                );
              } else {
                text(
                  'Okay. Alright. A lot of men at Virax Springs wanted to fuck me but the Ryzaan brothers always said no. I guess their divine… guidance gave that honor to you (nervous smile).',
                );
              }
            }
          });
          text(' ');
        } else if (s.girlid === 54) {
          html(
            ' <strong>Rhea:</strong> <em>' +
              "Do whatever you think is best, if you deem me ready for this new… adventure. I strongly believe it is God's will, should it happen.</em>" +
              ' ',
          );
        } else if (t.npc.girlid === 56) {
          html(
            '<strong>Kateryna:</strong> <em>' +
              "Hmm… Is that even natural? (Sigs) Okay, let's try it, even if I don't think you'll fit inside me.</em>" +
              ' ',
          );
        } else {
          text(' ');
          if (s.descroll2 === 1) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Hmm, alright, but you have to promise to be really careful, okay?</em>');
          }
          text(' ');
          if (s.descroll2 === 2) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(
              ' <em>' +
                'Actually I think I’m ready. I’ll let you do it. But be fucking careful or I’ll stop it right away.</em>',
            );
          }
          text(' ');
          if (s.descroll2 === 3) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(
              ' <em>' +
                'I’ve saved my ass to be taken on a special occasion. I guess this is it… But be fucking careful now okay, because it’s really, really tight!</em>',
            );
          }
          text(' ');
          if (s.descroll2 === 4) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Well okay, sure. Let’s do it. But be gentle. Promise me that!</em>');
          }
          text(' ');
          if (s.descroll2 === 5) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(
              ' <em>Alright, but you have to be really gentle with me. That’s an order if you want to do this!</em>',
            );
          }
          text(' ');
          if (s.cock >= 3) {
            html('<em>By the way, do you really think that massive… thing of yours will go in?</em>');
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.willpower >= 80) {
        html(' The girl gives it a really long thought before finally accepting your proposal. <br><br>');
        if (s.girlid === 54) {
          html(' <strong>Rhea:</strong> ');
          el('em', {}, () => {
            text('You are my guide, brother ');
            show(s.pcFirstName, '$pcFirstName');
            text(". My rod in this world. If you deem it to be… God's will, I accept.");
          });
          text(' ');
        } else if (t.npc.girlid === 56) {
          html(
            '<strong>Kateryna:</strong> <em>' +
              "(Sighs) Okay, okay. Let's do it. But be very, very gentle, please. You know I'm a very small girl.</em>" +
              ' ',
          );
        } else {
          text(' ');
          if (s.descroll2 === 1) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(
              ' <em>' +
                'Hmm… well, alright. But only because I’m curious. I won’t let you do anything that’s gonna hurt me. Not in any way, understand?</em>',
            );
          }
          text(' ');
          if (s.descroll2 === 2) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(
              ' <em>' +
                'Alright. Let’s do it. But only on my terms, okay? I call the shots. If I say stop. We stop, right? </em>',
            );
          }
          text(' ');
          if (s.descroll2 === 3) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(
              ' <em>' +
                'Fuck. I’m really nervous but I think it’s time. But we’re doing this completely on my terms. You do exactly as I say, okay?</em>',
            );
          }
          text(' ');
          if (s.descroll2 === 4) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(
              ' <em>' +
                'Alright. But if you push too hard or hurt me in anyway, you’ll be fucking sorry! Let’s get this done.</em>',
            );
          }
          text(' ');
          if (s.descroll2 === 5) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(
              ' <em>' +
                'Actually I’ve been thinking about this for some time. I think I’m ready. But be really fucking careful, okay?</em>',
            );
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.suggestdone === true && s.chance <= 0) {
      text(' ');
      include('Fail');
      html('<br><br>');
      if (s.willpower >= 1 && s.willpower <= 39) {
        html(' With meager words and an uncertain body language, the girl refuses to do as you say. <br><br>');
        if (s.descroll2 === 1) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>No… please, just accept that I’m not ready. I won’t do it!</em>');
        }
        text(' ');
        if (s.descroll2 === 2) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text('Actually no. I’m too tight down there. And you’re too big ');
            if (s.masterage >= 46) {
              text('and too old');
            }
            text('. It just feels wrong.');
          });
        }
        text(' ');
        if (s.descroll2 === 3) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>I don’t think I’m ready yet. Can’t we do something else?</em>');
        }
        text(' ');
        if (s.descroll2 === 4) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text('No, please, I’m not ready… Why don’t we… why don’t I suck your cock instead?');
            s.promisedoral = true;
          });
        }
        text(' ');
        if (s.descroll2 === 5) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(
            ' <em>' +
              'No, I’m certainly not ready. I don’t think you’re the right one. The right man that should take my virginity.</em>',
          );
        }
        text(' ');
        if (s.massivecock) {
          html('<em>And besides, that massive cock will never fit inside me!</em>');
        }
        text(' ');
      }
      text(' ');
      if (s.willpower >= 40) {
        html(
          ' The girl is very reluctant. Her body language sends a clear signal that this isn’t going to happen anytime soon. <br>' +
            '<br>',
        );
        if (s.girlid === 54) {
          html(' <strong>Rhea:</strong> ');
          el('em', {}, () => {
            text("No, I don't think I'm ready, brother ");
            show(s.pcFirstName, '$pcFirstName');
            text('. The Lord wants my purity intact. ');
            if (t.npc.status !== 10) {
              text(
                "I also think it would be appropriate for us to get married before we start exploring the pleasures of the flesh. We're not there yet.",
              );
            }
          });
          text(' ');
        } else {
          text(' ');
          if (s.masterlove <= 49 || s.hardsuggest === true) {
            text(' ');
            if (s.descroll2 === 1) {
              el('strong', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(' <em>Haha, no way! I don’t want your cock in my ass. Fucking never!</em>');
            }
            text(' ');
            if (s.descroll2 === 2) {
              el('strong', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(' <em>Are you insane? No fucking way I’m letting you fuck me back there.</em>');
            }
            text(' ');
            if (s.descroll2 === 3) {
              el('strong', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(' <em>Haha, no way! I’m saving my ass for someone else. Someone who isn’t you!</em>');
            }
            text(' ');
            if (s.descroll2 === 4) {
              el('strong', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              text(' ');
              el('em', {}, () => {
                text('No fucking way. You’re a sick');
                if (s.masterage >= 46) {
                  text(', old');
                }
                text(' pervert! And I’ll never let you take my ass!');
              });
            }
            text(' ');
            if (s.descroll2 === 5) {
              el('strong', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(' <em>You’re sick! I’ll never let you do that!</em>');
            }
            text(' ');
            if (s.massivecock) {
              el('em', {}, () => {
                text('And that huge');
                if (s.masterfilth <= 19) {
                  text(', smelly');
                }
                text(' cock of yours would probably tear me apart anyway.');
              });
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.masterlove >= 50 && s.hardsuggest === false) {
          text(' ');
          if (s.girlid === 54) {
            html(' <strong>Rhea:</strong> ');
            el('em', {}, () => {
              text("I don't think it's God's intention right now. Sorry, brother ");
              show(s.pcFirstName, '$pcFirstName');
              text(". I must pray about this… matter before I'm ready. It doesn't feel natural.");
            });
            text(' ');
          } else {
            text(' ');
            if (s.descroll2 === 1) {
              el('strong', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(' <em>Haha, well, sweety, I like you, but not so much that I’ll let you do that.</em>');
            }
            text(' ');
            if (s.descroll2 === 2) {
              el('strong', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(' <em>Nah, not right now. Let’s do something else, that doesn’t involve sex.</em>');
            }
            text(' ');
            if (s.descroll2 === 3) {
              el('strong', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(' <em>Maybe I’ll let you take my ass someday, but not today. I don’t feel like doing it.</em>');
            }
            text(' ');
            if (s.descroll2 === 4) {
              el('strong', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(' <em>Please honey, no, I don’t want you there. You just have to accept that.</em>');
            }
            text(' ');
            if (s.descroll2 === 5) {
              el('strong', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(' <em>Maybe when I’m ready, but that isn’t today, sorry!</em>');
            }
            text(' ');
            if (s.massivecock) {
              html('<em>And to be honest, your massive cock scares me a bit. You think it will fit?</em>');
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      s.refusedanalvirgin = true;
      text(' ');
    }
    text(' ');
  }
}
