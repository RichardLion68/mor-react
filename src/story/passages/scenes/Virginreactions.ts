// Migrated from Twine passage "Virginreactions".
import { el, html, include, random, s, show, t, text } from '../../api';

export const meta = { name: 'Virginreactions', tags: [] };

export default function p_Virginreactions() {
  s.skillroll = random(1, 100);
  text(' ');
  s.descroll = random(1, 5);
  text(' ');
  s.descroll2 = random(1, 5);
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
  t.mani = true;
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
  if (s.hardsuggest === true && s.willpower <= 29) {
    text(' ');
    s.chance += 10;
    text(' ');
  }
  text(' ');
  if (s.hardsuggest === true && s.willpower >= 40) {
    text(' ');
    s.chance -= 20;
    text(' ');
  }
  text(' ');
  if (s.girlid === 215) {
    text(' ');
    s.chance -= 100;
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
    s.chance -= 60;
  }
  text(' ');
  s.chance += s.likesadist;
  text(' ');
  if (s.scarefactor >= 5) {
    text(' ');
    s.chance -= 15;
  }
  text(' ');
  if (s.scarefactor >= 2) {
    text(' ');
    s.chance -= 15;
  }
  text(' ');
  if (s.masterlove <= 9) {
    text(' ');
    s.chance -= 35;
  }
  text(' ');
  if (s.masterlove <= 29) {
    text(' ');
    s.chance -= 15;
  }
  text(' ');
  if (s.masterlove <= 59) {
    text(' ');
    s.chance -= 15;
  }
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
  if (s.adpos === 0) {
    el('center', {}, () => {
      html('<strong>NOTE!</strong><br>');
      show(s.girlname, '$girlname');
      text(' is still a virgin!');
    });
    html("<br><br> In what manner do you suggest it's time for her to lose her virginity? ");
  }
  text(' ');
  if (s.adpos === 1) {
    text(' ');
    if (s.domsuggest === true) {
      text(' ');
      if (s.descroll === 1) {
        html('<strong>You:</strong> ');
        el('em', {}, () => {
          text('It’s time, ');
          show(s.girlname, '$girlname');
          text(
            ". You can't walk around this world without knowing how a manhood feels like. We're going on a ride – and you better brace yourself. This is gonna hurt!",
          );
        });
      }
      text(' ');
      if (s.descroll === 2) {
        html('<strong>You:</strong> ');
        el('em', {}, () => {
          text('Sweet, sweet ');
          show(s.girlname, '$girlname');
          text('. So innocent. Well… The time has come to take that innocence away. Follow me!');
        });
      }
      text(' ');
      if (s.descroll === 3) {
        html(
          '<strong>You:</strong> <em>' +
            "Your innocence is about to be taken! Spread your legs! You're gonna feel this for days after I'm done with you.</em>",
        );
      }
      text(' ');
      if (s.descroll === 4) {
        html(
          '<strong>You:</strong> <em>' +
            "I’m gonna invite you to a new world of sensations! Haha. Follow me. It's time to crack your snatch open!</em>",
        );
      }
      text(' ');
      if (s.descroll === 5) {
        html(
          '<strong>You:</strong> <em>' +
            "My cock can’t fucking take this. A virgin girl like you, walkin' around like she owns the place. I’m gonna show you how a real man feels like! Come with me.</em>",
        );
      }
      text(' ');
    }
    text(' ');
    if (s.normsuggest === true) {
      text(' ');
      if (s.descroll === 1) {
        html('<strong>You:</strong> ');
        el('em', {}, () => {
          text('It’s well over due, ');
          show(s.girlname, '$girlname');
          text(', don’t you think it’s time I show you how a real intercourse feels like? Come. Follow me.');
        });
      }
      text(' ');
      if (s.descroll === 2) {
        html('<strong>You:</strong> ');
        el('em', {}, () => {
          if (s.oralxp >= 10) {
            text('I know you can blow cock');
          } else {
            text('I know it’s scary to be around a stallion like me');
          }
          text(
            ' but you should learn how it feels like to have a man inside you. What do you say? Shall we… get it over with? (smile)',
          );
        });
      }
      text(' ');
      if (s.descroll === 3) {
        html(
          '<strong>You:</strong> <em>' +
            'I know it’s scary, but I really think it’s time I show you how a real man feels like. What do you say?</em>',
        );
      }
      text(' ');
      if (s.descroll === 4) {
        html(
          '<strong>You:</strong> <em>' +
            "What do you say? I think it's time for the two of us to sleep together. You're not gonna regret this. I promise!</em>",
        );
      }
      text(' ');
      if (s.descroll === 5) {
        html(
          '<strong>You:</strong> <em>' +
            "You want to sleep with me? I know you're still a virgin – but… your initiation is long overdue. Might as well get it over with. Right?</em>",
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
        text(' Your obedient ');
        show(t.callit, '_callit');
        html(' doesn’t object at all when your proposal sinks in. <br><br>');
        if (s.girlid === 54) {
          html(
            ' <strong>Rhea:</strong> <em>' +
              "You are my rod, my Master. I throw my naked body in your arms. Guide me, show me. It is the Lord's will, since you commanded it.</em>" +
              ' ',
          );
        } else if (t.npc.girlid === 56) {
          html(' <strong>Kateryna:</strong> ');
          el('em', {}, () => {
            text('Yes, ');
            show(s.callname, '$callname');
            text(
              ". House Wernadskiy is ready to give you your ultimate reward; the virginity of one of its daughters. Please, lead the way, and I hope you'll enjoy my young body.",
            );
          });
          text(' ');
        } else {
          text(' ');
          if (s.descroll2 === 1) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>My pussy has always been yours, master. It’s been… it’s been waiting for you.</em>');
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
              text(', I’m always ready. But… But if ');
              show(s.callname, '$callname');
              text(" doesn’t mind, please… could he be gentle with me? I'm really tight down there.");
            });
          }
          text(' ');
          if (s.descroll2 === 3) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>I… I’m ready. My pussy is always ready. Always. (nervous smile)</em>');
          }
          text(' ');
          if (s.descroll2 === 4) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text('Y… Yes, of course, I’m ready, ');
              show(s.callname, '$callname');
              text('. Take my pussy in any way you’d like.');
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
              text('I think I’m ready, I mean, I’m always ready for you, ');
              show(s.callname, '$callname');
              text('. But… Could you please be gentle to me?');
            });
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.willpower >= 1 && s.willpower <= 39) {
        html(' After some initial hesitation, the girl accepts your proposal. <br><br>');
        if (s.girlid === 54) {
          html(
            " <strong>Rhea:</strong> <em>You think I'm ready? You believe it is God's will?</em><br><br><strong>" +
              'You:</strong> <em>I do, Rhea. I do believe it. No, I know it.</em><br><br><strong>Rhea:</strong>' +
              ' <em>Then so be it. I throw myself at your feet. Show me the way of the flesh.</em> ',
          );
        } else if (t.npc.girlid === 56) {
          html(' <strong>Kateryna:</strong> ');
          el('em', {}, () => {
            text(" If you say it's time, I guess it's time. ");
            if (t.npc.masterlove <= 19) {
              text('(Fake smile) ');
            }
            text(
              "I'm happy you're the man who'll take my virginity. I've only read about how it might feel so I... Eh, I'm talking too much.  ",
            );
          });
          text(' ');
        } else {
          text(' ');
          if (s.scarefactor <= 1 && s.masterlove >= 10) {
            text(' ');
            if (s.descroll2 === 1) {
              el('strong', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              text(' ');
              el('em', {}, () => {
                text('Alright, but you have to be really careful okay? This is big for me. ');
                if (s.cock >= 3) {
                  text("And YOU'RE big as well!");
                }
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
                text('Okay, of course, I’m ready if you want to do it. But please, could you be careful? ');
                if (s.masterlove <= 9) {
                  text("I know you're cruel, ");
                  show(s.callname, '$callname');
                  text(', but this time, please, just show some leniency, please.');
                }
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
                if (s.girlid === 1) {
                  text(
                    "Ooh… Well… Mr. Robert used to say I was a very special flower that should be plucked by a very special man… I… I guess you're gonna be that man. I think I'm ready to… To finally enter womanhood (nervous smile).",
                  );
                } else {
                  text(
                    'I have waited for the right time and I guess this is it. Just… Just show some tenderness, okay?',
                  );
                }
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
                text('Alright, I’m ready. Just be really, really careful, okay? I don’t want to be hurt or anything. ');
                if (s.masterlove >= 70) {
                  text('But I know I can trust you, honey (nervous smile).');
                }
                text(' ');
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
                text('Alright, I’ll do it. I’ll have sex with you. But you gotta promise to be careful, okay? ');
                if (s.masterlove >= 70) {
                  text("I… I know you will, sweetheart. I'm just nervous!");
                }
                text(' ');
              });
            }
            text(' ');
          } else {
            text(' ');
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text(' ');
              if (s.descroll2 === 1) {
                text("Ehm… Well… Okay. Even if you've behaved like an ass lately. ");
              }
              text(' ');
              if (s.descroll2 === 2) {
                text('Alright… Alright… But this doesn’t mean I like you, Sir. We still have some issues to settle.');
              }
              text(' ');
              if (s.descroll2 === 3) {
                text("Okay. I'll do it. If you're really careful. And promise me you'll start behaving better?");
              }
              text(' ');
              if (s.descroll2 === 4) {
                text(
                  'If I say yes, will you promise to start behaving better towards me? And… You have to be really careful, okay?',
                );
              }
              text(' ');
              if (s.descroll2 === 5) {
                text(
                  'Well… If… If it can make things better between us I guess… We could just do it… But you have to promise me to be careful, okay?',
                );
              }
              text(' ');
            });
            text(' ');
          }
          text(' ');
        }
        text('  ');
      }
      text(' ');
      if (s.willpower >= 40 && s.willpower <= 79) {
        text(' The girl gives it a long thought before finally accepting your proposal');
        if (s.scarefactor >= 2) {
          text(' - despite her apparent anger toward you');
        }
        html('. <br><br>');
        if (s.girlid === 54) {
          html(
            ' <strong>Rhea:</strong> <em>' +
              "I… I… guess if it's the Lord's will. I am ready. I throw my naked body into your arms. Show me the way. Be my guide.</em>" +
              ' ',
          );
        } else if (t.npc.girlid === 56) {
          html(
            " <strong>Kateryna:</strong> <em>(Nervous smile) I guess it's time.</em><br><br>" +
              ' The girl moves toward you and presses her body against yours, trembling slightly. <br><br><strong>' +
              'Kateryna:</strong> <em>' +
              "May you enjoy the ultimate reward from House Wernadskiy; one of their virgin daughters. Come, let's go…</em>" +
              ' ',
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
              text('Hmm, I guess I’m ready. But if you do anything wrong, I’ll stop right away, okay? ');
              if (s.masterlove >= 70) {
                text('Understood, honey? (smile)');
              }
              text(' ');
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
              text('Alright, I’ll do it. Just to get it over with. ');
              if (s.masterlove >= 70) {
                text(
                  "Haha, I guess it's a crucial part of all this… courting and loving stuff we've been doing lately (smile).",
                );
              }
              text(' ');
            });
          }
          text(' ');
          if (s.descroll2 === 3) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(
              ' <em>' +
                "I’ll do it, if you promise to be really, really careful? And that's an order. Not a suggestion. Okay?</em>",
            );
          }
          text(' ');
          if (s.descroll2 === 4) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text(
                "I’ll do it, but only if you’re really careful, okay? I cant stress how serious I am when saying that. You're gonna regret yourself if you do anything stupid. ",
              );
              if (t.npc.status === 10) {
                text('Got it, husband?');
              }
            });
          }
          text(' ');
          if (s.descroll2 === 5) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>I’ll do it, if you promise to be careful?</em>');
          }
          text(' ');
          if (s.cock >= 3) {
            html(
              '<br><br><em>' +
                'By the way, do you really think that huge thing of yours will fit inside my pussy? Without hurting me?</em>',
            );
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.willpower >= 80) {
        html(' The girl gives it a really long thought before finally accepting your proposal. <br><br>');
        if (s.descroll2 === 1) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>Hmm, well…. Noo… hmm… well okay, I’ll do it. I guess it can’t kill me!</em>');
        }
        text(' ');
        if (s.descroll2 === 2) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>Alright, I’ll do it. But only because I… want to, okay.</em>');
        }
        text(' ');
        if (s.descroll2 === 3) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>I’ll do it. But if you do anything that hurts, I’ll fucking kill you, okay?</em>');
        }
        text(' ');
        if (s.descroll2 === 4) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>Okay. But if it hurts or anything, you’ll be really sorry, okay?</em>');
        }
        text(' ');
        if (s.descroll2 === 5) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>Alright. But you owe me after this. Got it?</em>');
        }
        text(' ');
        if (s.cock >= 3) {
          html('<em>And if that fucking huge cock thrashes me too much, we’re aborting this right away.</em>');
        }
        text(' ');
      }
      text(' ');
      if (s.domsuggest === true) {
        html('<br><br>');
        show(s.girlnames, '$girlnames');
        html(' <strong>WILLPOWER (-2)</strong> and <strong>Happiness (-2)</strong> have decreased! ');
        s.willpower -= 2;
        text(' ');
        s.happiness -= 2;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.suggestdone === true && s.chance <= 0) {
      text(' ');
      include('Fail');
      html('<br><br>');
      if (s.willpower <= 39) {
        html(' Even if she looks uncertain and afraid, the girl refuses to follow your command. <br><br>');
        if (s.girlid === 54) {
          html(' <strong>Rhea:</strong> ');
          el('em', {}, () => {
            text("I think… It's best if we'd get married first, don't you agree? ");
            if (t.npc.traitrel === 5) {
              text("I am convinced the Lord wouldn't want to have it any other way.");
            }
          });
          text(' ');
        } else {
          text(' ');
          if (s.descroll2 === 1) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Ehm. Actually, I prefer to stay virgin. At least for now. Please respect that.</em>');
          }
          text(' ');
          if (s.descroll2 === 2) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              if (s.girlid === 1) {
                text(
                  "Ehm… I… I think I'll pass. Okay? I remember how Mr. Robert once said that I was a very special flower that a very special man should pluck one day. I… I think he told me those words for a reason. ",
                );
              } else {
                text('No, I’d prefer not to. I’m actually a bit tired to this is not a good day.');
              }
            });
          }
          text(' ');
          if (s.descroll2 === 3) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Maybe some other time, okay? I don’t feel like doing it right now.</em>');
          }
          text(' ');
          if (s.descroll2 === 4) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              if (t.npc.status === 10) {
                text(
                  "I… I know I'm your wife and that I have certain… obligations. But… I don’t think I'm ready yet… Sorry, husband.",
                );
              } else {
                text(
                  'I think our relationship should be of a more professional sort, don’t you? I’ll just be your maid. Nothing sexual.',
                );
              }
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
              text('I actually don’t feel comfortable doing it with you. So please, can you accept that? ');
              if (s.masterage >= 46 && s.wsex !== 1) {
                text('Besides, you’re way too old for me. Why don’t you find someone your own age?');
              }
            });
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.willpower >= 40) {
        html(
          ' The girl looks very reluctant and her body language sends a clear signal that this isn’t going to happen anytime soon. <br>' +
            '<br>',
        );
        if (s.masterlove <= 49 || s.domsuggest === true) {
          text(' ');
          if (s.girlid === 54) {
            html(' <strong>Rhea:</strong> ');
            el('em', {}, () => {
              text('No, brother ');
              show(s.pcFirstName, '$pcFirstName');
              text('. I am not ready to indulge in the ways of the flesh just yet. ');
              if (t.npc.status !== 10 && t.npc.traitrel === 5) {
                text('And we better get married first. I am convinced that the Lord wants that.');
              }
              text(' ');
              if (s.domsuggest === true) {
                text("And please, don't talk to me like that. It's sinful.");
              }
            });
            text(' ');
          } else {
            text(' ');
            if (s.descroll2 === 1) {
              el('strong', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(
                ' <em>' +
                  'No fuck you, I don’t like your attitude. And my pussy is off limits! Every day of the week!</em>',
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
                text('Haha, fuck you! Who do you think you are? Some ');
                if (s.masterage >= 46) {
                  text('old');
                }
                text(" pervert who wants to nail every girl he sees? Well this girl is off limits! I'm saving myself.");
              });
            }
            text(' ');
            if (s.descroll2 === 3) {
              el('strong', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(' <em>I’ll never surrender to you! Just leave me alone!</em>');
            }
            text(' ');
            if (s.descroll2 === 4) {
              el('strong', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(' <em>Haha, in your dreams! Just leave me alone, okay?</em>');
            }
            text(' ');
            if (s.descroll2 === 5) {
              el('strong', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(' <em>Ehm, no! No fucking way! And I’ll never give my virginity to you!</em>');
            }
            text(' ');
            if (s.cock >= 3) {
              el('em', {}, () => {
                text('And that huge');
                if (s.masterfilth <= 19) {
                  text(', smelly');
                }
                text(' cock of yours would probably tear my pussy apart anyway.');
              });
            }
            text(' ');
          }
          text('  ');
        }
        text(' ');
        if (s.masterlove >= 50 && s.domsuggest !== true) {
          text(' ');
          if (s.girlid === 215) {
            html(' <strong>Seve:</strong> ');
            el('em', {}, () => {
              text(
                'I… I would prefer to keep my virginity. My womb is a sacred vessel. A purity I wish to preserve. We can do something else, ',
              );
              show(s.callname, '$callname');
              text('? Anal sex, oral sex. Just… Just say what you want from me.');
            });
            text(' ');
          } else if (s.girlid === 54) {
            html(' <strong>Rhea:</strong> ');
            el('em', {}, () => {
              text('I am certain the two of us will walk the path of the flesh one day, but I am not ready yet. ');
              if (t.npc.status !== 10 && t.npc.traitrel === 5) {
                text('And we better get married first. I am convinced that the Lord wants it that way.');
              }
              text(' ');
            });
            text(' ');
          } else {
            text(' ');
            if (s.descroll2 === 1) {
              el('strong', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(
                ' <em>' +
                  'Well, sweety, I like your kind words, but my pussy is still not going to be owned by you tonight. Let’s just do something else. Okay?</em>',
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
                  'Hmm, I like you, I do, but no, I don’t feel like it right now. Perhaps never. Or maybe another day. Got it?</em>',
              );
            }
            text(' ');
            if (s.descroll2 === 3) {
              el('strong', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(' <em>Thank you, but no. Not today.</em>');
            }
            text(' ');
            if (s.descroll2 === 4) {
              el('strong', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(' <em>Naah, not today, okay? Just accept that.</em>');
            }
            text(' ');
            if (s.descroll2 === 5) {
              el('strong', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              text(' ');
              el('em', {}, () => {
                if (s.masterage >= 46 && s.age <= 19) {
                  text('I think you’re a bit too old for this young girl, don’t you?');
                } else {
                  text('I’m not really up to something so big today, okay?');
                }
              });
            }
            text(' ');
            if (s.cock >= 3) {
              html('<em>And to be honest, your massive cock scares me a bit. I don’t think it will fit.</em>');
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      s.refusedvirgin = true;
      text(' ');
    }
    text(' ');
  }
}
