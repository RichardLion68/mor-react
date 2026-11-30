// Migrated from Twine passage "GirlAboutSex".
import { el, html, include, random, s, show, t, text } from '../../api';
import { addmins } from '../../widgets';

export const meta = { name: 'GirlAboutSex', tags: [] };

export default function p_GirlAboutSex() {
  s.descroll = random(1, 4);
  text(' ');
  s.descroll2 = random(1, 7);
  text(' ');
  if (s.action3 === false && s.action1 === false) {
    text(' ');
    if (t.nogoodsex === true && s.sexfeel >= 1) {
      s.sexfeel = 0;
    }
    text(' ');
    if (t.cumaddict === true && t.npc.traitaddictgood >= 1 && (s.mouthcum === true || s.throatcum === true)) {
      text(' ');
      t.cumsatisfied = true;
      text(' ');
    }
    text(' ');
    if (s.sexfeel <= -6 && s.goodfester >= 10) {
      s.goodfester -= 1;
    }
    text(' ');
    if (s.sexfeel <= -6) {
      s.badfester -= 1;
    }
    text(' ');
    t.angermod = 0;
    text(' ');
    t.happmod = 0;
    text(' ');
    t.affmod = 0;
    text(' ');
    if (s.sexfeel <= -10) {
      text(' ');
      show(s.girlname, '$girlname');
      text(
        " seems disgusted and devastated, her cheeks smeared in sweat and tears. You've put her through a session devoid of any loving intimacy. ",
      );
      if (t.cumsatisfied === true) {
        text(' A faint twitch at the corner of ');
        show(s.girlnames, '$girlnames');
        text(' mouth tells you she got what she wanted from you, however, which is at least a small victory.');
      }
      text('  ');
      if (t.cumaddict === true && t.cumsatisfied !== true) {
        text('In addition to this, her craving for cum was not fulfilled.');
      }
      t.angermod = 3;
      t.happmod = -3;
      text(' ');
    }
    text(' ');
    if (s.sexfeel === -8 || s.sexfeel === -9) {
      show(s.girlname, '$girlname');
      text(' seems disgusted and looks at you with loathing and revulsion. ');
      t.angermod = 3;
      t.happmod = -3;
      text(' ');
    }
    text(' ');
    if (s.sexfeel === -7) {
      show(s.girlname, '$girlname');
      text(
        " seems terribly shaken. You can tell by looking at her eyes that she's lost a great deal of self-esteem due to your perverted misuse of her body.  ",
      );
      t.angermod = 2;
      t.happmod = -3;
      text('   ');
    }
    text(' ');
    if (s.sexfeel === -5 || s.sexfeel === -6) {
      show(s.girlname, '$girlname');
      text(
        " seems very uncomfortable. You’ve put her through severe unpleasantness that've left her with a feeling of disgust. She looks at you with resentment, her face smeared in sweat. ",
      );
      t.angermod = 1;
      t.happmod = -2;
      text(' ');
    }
    text(' ');
    if (s.sexfeel === -3 || s.sexfeel === -4) {
      text(' ');
      show(s.girlname, '$girlname');
      text(
        " seems both repulsed and sad – obvious signs that your interaction was an unpleasant experience that'll leave a lingering mark in her feelings toward you. ",
      );
      if (s.scarefactor <= 0) {
        t.angermod = 1;
      }
      t.happmod = -3;
      text('  ');
    }
    text(' ');
    if (s.sexfeel === -2) {
      text(' ');
      show(s.girlname, '$girlname');
      text(
        ' seems distant and uneasy after you’ve finished. It’s really hard to tell if she’s enjoyed herself. Her silent rigidity gives you a hint that she’s probably not particularly pleased, however.',
      );
    }
    text(' ');
    if (s.sexfeel === -1) {
      show(s.girlname, '$girlname');
      text(
        " doesn't seem very pleased, staying silent and unresponsive after finishing her sexual interaction with you. She's not expressing any severe discomfort, however, so it couldn't have been that awful.",
      );
    }
    text(' ');
    if (s.sexfeel === 0) {
      show(s.girlname, '$girlname');
      text(" is expressionless. It's impossible to tell if she's enjoyed her sexual interaction with you. ");
    }
    text(' ');
    if (s.sexfeel === 1 || s.sexfeel === 2) {
      show(s.girlname, '$girlname');
      text(
        ' seems pretty relaxed – having placed herself in a more comfortable position, with eyes closed and fingers folded together. She’s not acting particularly ecstatic but doesn’t express any forms of aversion or discomfort. ',
      );
    }
    text(' ');
    if (s.girlid !== 13) {
      text(' ');
      if (s.sexfeel === 3 || s.sexfeel === 4) {
        show(s.girlname, '$girlname');
        text(
          ' smiles as she places herself right next to you. The girl has truly felt pleasure – a fact that’s confirmed by her suggestive and relaxed posture as she squeezes herself against your body.',
        );
      }
      text(' ');
      if (s.sexfeel === 5 || s.sexfeel === 6) {
        show(s.girlname, '$girlname');
        text(
          ' gives you a genuine, appreciative smile. She’s clearly enjoyed herself and shivers from pleasure as she strokes your shoulders and paints with her fingers on your chest.',
        );
      }
      text(' ');
      if (s.sexfeel === 7) {
        show(s.girlname, '$girlname');
        text(
          ' is panting heavily with a wide smile on her lips. She’s received a great, pleasurable experience from your intercourse and her entire body still churns from arousal. ',
        );
        s.scarefactor -= 1;
        text(' ');
      }
      text(' ');
      if (s.sexfeel >= 8 && s.sexfeel <= 10) {
        show(s.girlname, '$girlname');
        text(
          " still moans from sexual pleasure as your own ecstasy fades – she's lost herself in a heavenly state after experiencing something that satisfied every one of her desires. ",
        );
        s.scarefactor -= 1;
        text(' ');
      }
      text(' ');
      if (s.sexfeel >= 11 && s.sexfeel <= 13) {
        show(s.girlname, '$girlname');
        text(
          " continues touching herself after the session is over, giving out faint moans of pleasure that confirm you've taken her through a heavenly experience. ",
        );
      }
      text(' ');
      if (s.sexfeel >= 14) {
        text('As ');
        show(s.girlname, '$girlname');
        text(
          " falls onto her back, it looks like she's been hit by a denaar rush, lying like a shivering heap of sweat-covered flesh - completely engrossed by the wild ecstasy left by your heavenly session together.     ",
        );
        s.scarefactor -= 1;
      }
      text(' ');
    } else {
      text('  ');
      if (s.sexfeel >= 3 && s.sexfeel <= 5) {
        show(s.girlname, '$girlname');
        text(
          " smiles at you while she's sinking into the softness of your bed. There's no doubt that she's enjoyed herself, but you also notice something shameful going through her body that's hard to interpret.",
        );
      }
      text(' ');
      if (s.sexfeel >= 6) {
        show(s.girlname, '$girlname');
        text(
          ' almost loses herself in a wave of sexual ecstasy before regaining her senses. Your companion has obviously enjoyed herself, even if her troubled mind seems to work with accepting the fact that her Master could arouse her to such unimaginable heights.',
        );
      }
      text(' ');
    }
    text(' ');
    if (s.sexfeel >= 3 && s.masterlove <= 9) {
      html('<br><br>Somehow, ');
      show(s.girlname, '$girlname');
      text(' seems to have temporarily forgotten about her resentful feeling toward you.');
    }
    text(' ');
    if (
      s.sexfeel >= 1 &&
      s.sexfeel <= 4 &&
      s.likesadist <= 49 &&
      s.willpower >= 1 &&
      s.descroll2 <= 5 &&
      t.bite !== true
    ) {
      html('<br><br>');
      if (s.masterlove >= 50) {
        text(' ');
        if (s.girlid !== 13) {
          text(' ');
          if (s.descroll2 === 1) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(
              ' <em>' +
                'Mmmh… That wasn’t too bad. I’d really like to get myself something sweet to eat right now. How about you?</em>',
            );
          }
          text(' ');
          if (s.descroll2 === 2) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>I could sleep for hours right now. Phew… that was intense…</em>');
          }
          text(' ');
          if (s.descroll2 === 3) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(
              ' <em>' +
                '(Laughter) I really, really like you, you know… I’d like to do something? Maybe go see a movie?</em>',
            );
          }
          text(' ');
          if (s.descroll2 === 4) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(" <em>Wow… That was really nice. I'm wasted. In a good way.</em>");
          }
          text(' ');
          if (s.descroll2 === 5) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Oh man, I think I love you!</em>');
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
            if (s.descroll2 === 1) {
              text('Wow… I… I don’t know what to say… That was… Intense.');
            }
            text(' ');
            if (s.descroll2 === 2) {
              text('I… Wow… Okay, I have some chores to do now… So… I have five more minutes here with you, okay?');
            }
            text(' ');
            if (s.descroll2 === 3) {
              text('Was… Was there something else you wanted me to do, Sir?');
            }
            text(' ');
            if (s.descroll2 === 4) {
              text(
                'Thank you for not… Hurting me. I think I even found some… pleasure myself while having sex with you (nervous smile).',
              );
            }
            text(' ');
            if (s.descroll2 === 5) {
              text('That was… Very… Special…');
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
      } else {
        text(' ');
        if (s.girlid !== 13) {
          text(' ');
          if (s.descroll2 === 1) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Mmhh… That was... Intense!</em>');
          }
          text(' ');
          if (s.descroll2 === 2) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>(Smiling) Man… You really know your game.</em>');
          }
          text(' ');
          if (s.descroll2 === 3) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>MMh… (smile)</em>');
          }
          text(' ');
          if (s.descroll2 === 4) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text('I’d actually like it if we tried this again someday. ');
              if (s.likesadist <= 10) {
                text('Maybe you could do it a bit less rough next time though?');
              } else {
                text('Maybe you could make it a bit more… brutal next time, though?');
              }
            });
          }
          text(' ');
          if (s.descroll2 === 5) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Okay (smile). I’m gonna get me something to eat now.</em>');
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
            if (s.descroll2 === 1) {
              text('Okay, Sir. Was it… Something else you wanted?');
            }
            text(' ');
            if (s.descroll2 === 2) {
              text('Alright, Master. I have some chores to do. Was there anything else you wanted me to do?');
            }
            text(' ');
            if (s.descroll2 === 3) {
              text(
                'I need to go and continue my studies… And chores, of course. Could I help you with something else?',
              );
            }
            text(' ');
            if (s.descroll2 === 4) {
              text('Thank you, Master. That wasn’t too bad…');
            }
            text(' ');
            if (s.descroll2 === 5) {
              text('Wow… That was… Special, Master. Was there something else you wanted before I continue my chores?');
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
    if (t.nocom !== true) {
      text(' ');
      if (s.sexfeel <= -7 && s.likesadist <= 49 && s.willpower >= 5 && s.descroll2 <= 5 && t.bite !== true) {
        html('<br><br>');
        if (s.masterlove >= 40) {
          text(' ');
          if (s.girlid !== 13) {
            text(' ');
            if (s.descroll2 === 1) {
              el('strong', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(' <em>Shit… I thought you liked me?... This was… pretty awful…</em>');
            }
            text(' ');
            if (s.descroll2 === 2) {
              el('strong', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(' <em>Aww… Shit. That was really unpleasant. </em>');
            }
            text(' ');
            if (s.descroll2 === 3) {
              el('strong', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              text(' ');
              el('em', {}, () => {
                text('I almost feel… abused. ');
                if (s.willpower >= 20) {
                  text('Anyway… We can talk later.');
                } else {
                  text('But I guess… I shouldn’t… complain.');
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
                if (s.willpower <= 14) {
                  text('(Sobbing)');
                }
                text(' Alright. I think I should get going. ');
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
                text('That was… awful… ');
                if (s.willpower >= 25) {
                  text('Asshole!');
                }
              });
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
              if (s.descroll2 === 1) {
                text('That was… Horrible. Please… Remember our… agreement. ');
              }
              text(' ');
              if (s.descroll2 === 2) {
                text("I… (sobbing)… I have some… chores do to. And I think I'm honestly hurt… So… I have to go…");
              }
              text(' ');
              if (s.descroll2 === 3) {
                text('(Sobbing) Why… Why did you do that to me?');
              }
              text(' ');
              if (s.descroll2 === 4) {
                text(
                  'Master… (faint sobbing) I… I don’t think I can… offer myself anymore if you continue raping me like that.',
                );
              }
              text(' ');
            });
            text(' ');
          }
          text(' ');
        } else {
          text(' ');
          if (s.descroll2 === 1) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>You’re nothing more than a sadistic perv… I hate you…</em>');
          }
          text(' ');
          if (s.descroll2 === 2) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>What the hell was that?</em>');
          }
          text(' ');
          if (s.descroll2 === 3) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>(Sobbing) Don’t you ever… Do that again…</em>');
          }
          text(' ');
          if (s.descroll2 === 4) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(" <em>You… fucking.'. That was not okay!</em>");
          }
          text(' ');
          if (s.descroll2 === 5) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>You’re nothing… just… you’re just filth to me…</em>');
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (
        s.sexfeel >= -6 &&
        s.sexfeel <= -2 &&
        s.likesadist <= 49 &&
        s.willpower >= 5 &&
        s.descroll2 <= 5 &&
        t.bite !== true
      ) {
        html('<br><br>');
        if (s.girlid !== 13) {
          text(' ');
          if (s.descroll2 === 1) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text("That was very unpleasant… Don't ever ");
              if (s.hadoral !== true) {
                text('fuck me');
              } else {
                text('let me take it');
              }
              text(' like that again, okay?');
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
              if (s.age >= 19) {
                text('It… It felt like you raped me! Please… Was that really necessary?');
              } else {
                text('(Sobbing) How could you do that to me?!');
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
              if (s.age >= 19) {
                text('That was… unpleasant. What do you think you’re doing? You can’t just use me like that.');
              } else {
                text("I… I… I'm just a young girl… You shouldn’t treat me like that…");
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
              text('Didn’t you notice I was uncomfortable? ');
              if (s.willpower >= 20) {
                text('Not fun at all…');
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
            html(" <em>(Sobbing) Didn't… didn't you notice I was hurting?</em>");
          }
          text(' ');
        } else {
          text(' ');
          t.ran = random(1, 5);
          text(' ');
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          el('em', {}, () => {
            text(' ');
            if (t.ran === 1) {
              text("(Faint sobbing) Okay… I… I guess we're done here? I need to go wash myself.");
            }
            text(' ');
            if (t.ran === 2) {
              text('(Sigh) That was… Far from pleasant. I… Never mind. I need to go wash myself.');
            }
            text(' ');
            if (t.ran === 3) {
              text(
                "Are you happy and satisfied? I'm… glad someone here has all his needs fulfilled. You'll find me in the restroom if you want anything (fake smile).",
              );
            }
            text(' ');
            if (t.ran === 4) {
              text(
                "(Sigh) That was… A new kind of experience… Ehm, I'm feeling a bit sore. I think I'll head to the restroom.",
              );
            }
            text(' ');
            if (t.ran === 5) {
              text("Alright, I'm done here. Here's a cloth to… clean yourself. I need to take a shower.");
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
    if (
      s.sexfeel <= -2 &&
      t.cumaddict === true &&
      s.willpower >= 5 &&
      s.descroll2 <= 5 &&
      (s.mouthcum === true || s.throatcum === true)
    ) {
      text(' ');
      t.ranc = random(1, 6);
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.ranc === 1) {
          text('(Shivers) But I forgive you, this time, since you gave me your cum.');
        }
        text(' ');
        if (t.ranc === 2) {
          text("It would be worse if you hadn't cum in my mouth…");
        }
        text(' ');
        if (t.ranc === 3) {
          text('(Sudden shiver of ecstasy) Damn, I feel too good to be mad right now…');
        }
        text(' ');
        if (t.ranc === 4) {
          text('(Shivers from ecstasy) Fuck it… This is not the time to be mad.');
        }
        text(' ');
        if (t.ranc === 5) {
          text('(Sighs) I dislike you… But you have something I desperately need…');
        }
        text(' ');
        if (t.ranc === 6) {
          text("(Sighs in relief) I… I just can't be mad right now.");
        }
        text(' ');
      });
      html(
        '<br><br><div class="blink_me"><strong>SPECIAL EFFECT: Semen Addiction has been satisfied!</strong>' +
          '</div><br>',
      );
      show(s.girlnames, '$girlnames');
      html(
        ' <strong>Hate (-1)</strong>, <strong>Anger (-1)</strong> and <strong>Affection (+2)</strong>' +
          ' toward you have been modified! ',
      );
      if (t.npc.hate >= 2) {
        t.npc.hate -= 1;
      }
      text(' ');
      if (s.scarefactor >= 1) {
        s.scarefactor -= 1;
      }
      text(' ');
      s.masterlove += 2;
      text(' ');
    }
    text(' ');
    if (s.sexfeel <= -3 && s.willpower <= 4 && s.descroll2 <= 5) {
      html('<br><br>');
      t.ranfeel = random(1, 18);
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.ranfeel === 1) {
          text(' I… I hope you enjoyed my body, ');
          show(s.callname, '$callname');
          text('. (shivering smile) ');
        }
        text(' ');
        if (t.ranfeel === 2) {
          text(' Do I have ');
          show(s.callname, '$callname');
          text("'s permission to leave? I feel… I feel a bit sick… ");
        }
        text(' ');
        if (t.ranfeel === 3) {
          text('(Shivering voice) May I go, ');
          show(s.callname, '$callname');
          text('? I need to… tend to myself… ');
        }
        text(' ');
        if (t.ranfeel === 4) {
          el('em', {}, () => {
            text(' (Shivering voice) Thank… you… for fucking me, ');
            show(s.callname, '$callname');
            text('.');
          });
        }
        text(' ');
        if (t.ranfeel === 5) {
          text('I… I hope you really enjoyed my body, ');
          show(s.callname, '$callname');
          text('.');
        }
        text(' ');
        if (t.ranfeel === 6) {
          text('Thank you so much for fucking me, ');
          show(s.callname, '$callname');
          text('. My… sole purpose in life is to… please you.');
        }
        text(' ');
        if (t.ranfeel === 7) {
          text('(Faint sobbing) May I go, ');
          show(s.callname, '$callname');
          text('? I have some chores to do.');
        }
        text(' ');
        if (t.ranfeel === 8) {
          text('Thank you, ');
          show(s.callname, '$callname');
          text('. I… really… enjoyed myself.');
        }
        text(' ');
        if (t.ranfeel === 9) {
          text('I hope you found my ');
          if (t.age <= 21) {
            text('young');
          }
          text(' body pleasing, ');
          show(s.callname, '$callname');
          text('. I am happy for… for the honor of being your fuck-toy.');
        }
        text(' ');
        if (t.ranfeel === 10) {
          text('(Long pause) I… I have to go, if that is allowed, ');
          show(s.callname, '$callname');
          text('?');
        }
        text(' ');
        if (t.ranfeel === 11) {
          text('I hope you… enjoyed yourself, ');
          show(s.callname, '$callname');
          text('. Your… (faint shiver) well-being is my… most sacred duty.');
        }
        text(' ');
        if (t.ranfeel === 12) {
          text("I… I hope I've pleased you, ");
          show(s.callname, '$callname');
          text('.');
        }
        text(' ');
        if (t.ranfeel === 13) {
          text('(Fake smile) That was so… good, ');
          show(s.callname, '$callname');
          text('. Thank you.');
        }
        text(' ');
        if (t.ranfeel === 14) {
          text('What… What do you want me to do now, ');
          show(s.callname, '$callname');
          text('?');
        }
        text(' ');
        if (t.ranfeel === 15) {
          text('I hope I have pleased you, ');
          show(s.callname, '$callname');
          text('.');
        }
        text(' ');
        if (t.ranfeel === 16) {
          text('W… Where do you want your slave now, Sir?');
        }
        text(' ');
        if (t.ranfeel === 17) {
          text("(Fake smile) I have some chores to attend. If you… don't want me to clean your cock, may I go?");
        }
        text(' ');
        if (t.ranfeel === 18) {
          text(
            'I… believe my attention is needed elsewhere. May I go? Thank you for fucking me, by the way. (Fake smile) I wholeheartedly enjoyed it.',
          );
        }
        text(' ');
      });
      text(' ');
    }
    text(' ');
    if (s.sexfeel >= 5 && s.likesadist <= 49 && s.willpower >= 1 && s.descroll2 <= 5 && t.bite !== true) {
      html('<br><br>');
      if (s.masterlove >= 50) {
        text(' ');
        if (s.girlid !== 13) {
          text(' ');
          if (s.girlid === 52) {
            text(' ');
            t.ran = random(1, 5);
            text(' ');
            el('strong', {}, () => {
              show(t.girlname, '_girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text(' ');
              if (t.ran === 1) {
                text('That was one great fuck, ');
                show(s.pcFirstName, '$pcFirstName');
                text('. (Smiles) Almost as good as our first time at The Palace.');
              }
              text(' ');
              if (t.ran === 2) {
                text('Wow… You know how to take me away. I love you so much…');
              }
              text(' ');
              if (t.ran === 3) {
                text(
                  'Wow. That was great. Getting screwed in Redhaven almost beats getting screwed in my maiden chamber.',
                );
              }
              text(' ');
              if (t.ran === 4) {
                text(
                  "I love you so much, husband. One day, we'll rule the world together. In the meantime, let's continue doing this. It's so inspiring.",
                );
              }
              text(' ');
              if (t.ran === 5) {
                text("I really needed that, husband. You're so good! I knew I made the right choice.");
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
              text(' ');
              el('em', {}, () => {
                text('Oh… fuck… I love you! That was great... ');
                if (t.npc.status === 10) {
                  text("I'm so happy to be your wife.");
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
                if (t.npc.status !== 10) {
                  text('Oh man. I’m in heaven. Thank you, thank you!');
                } else {
                  text("I'm so happy I married you, husband.");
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
                text('Wow… I feel like the luckiest girl alive. What do you wanna do now, ');
                show(s.callname, '$callname');
                text('? (smile) ');
              });
            }
            text(' ');
            if (s.descroll2 === 4) {
              el('strong', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(' <em>I could do it again right now! Fuck that was nice, honey!</em>');
            }
            text(' ');
            if (s.descroll2 === 5) {
              el('strong', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(
                ' <em>I… love you. (Long silence) You wanna… do something together after this? Go to the diner?</em>',
              );
            }
            text(' ');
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
            if (s.descroll2 === 1) {
              text('I… I don’t have any more comments to that other than… Wow… That was… Very special.');
            }
            text(' ');
            if (s.descroll2 === 2) {
              text(
                "You're… You're good at that. Pleasuring women, I mean (blushing). Anyway… I… I think I have some chores to do. Thank you, Master.",
              );
            }
            text(' ');
            if (s.descroll2 === 3) {
              text('Thank you, Master… That was… Really, really special.');
            }
            text(' ');
            if (s.descroll2 === 4) {
              text(
                "I have to say… You're really good at what you're doing. I guess that agreement benefits the two of us sometimes (smile).",
              );
            }
            text(' ');
            if (s.descroll2 === 5) {
              text('That… Really special. Thank you for… pleasuring me as well as yourself, Master (smile).');
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
      } else {
        text(' ');
        if (s.girlid !== 13) {
          text(' ');
          if (s.descroll2 === 1) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(" <em>Man… you're good at this… Mmmh…</em>");
          }
          text(' ');
          if (s.descroll2 === 2) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Wow… that was really great...</em>');
          }
          text(' ');
          if (s.descroll2 === 3) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Wow! That was… that was great.</em>');
          }
          text(' ');
          if (s.descroll2 === 4) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text("You're really good. Thank you. ");
              if (t.npc.status === 10) {
                text('What a great way to treat your wife (wink).');
              } else {
                text('Do you treat all your women like this?');
              }
            });
          }
          text(' ');
          if (s.descroll2 === 5) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>That was lovely. You really know how to please a woman.</em>');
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
            if (s.descroll2 === 1) {
              text(
                '(Blush) You are surely well-educated in the ways of pleasuring the opposite sex. Ehm, sorry if I sound a bit off… I should probably attend to my chores now.',
              );
            }
            text(' ');
            if (s.descroll2 === 2) {
              text(
                'You know your way around the female body… I cannot argue with that. Thank you for not… Raping me, Master. ',
              );
              if (s.wsex >= 1) {
                text('Ehm. Sorry. I mean husband (smile). Even if the difference is quite small.');
              }
              text(' ');
            }
            text(' ');
            if (s.descroll2 === 3) {
              text(
                "Wow… I think… If everything continues like this, I guess we made a pretty nice deal after all. Ehm, not that I… have any requests. I know I'm technically your slave and all that",
              );
              if (s.wsex >= 1) {
                text("- even if we're married. I'm kinda familiar with how the laws work in Ikaanos.");
              }
              text('.');
            }
            text(' ');
            if (s.descroll2 >= 4) {
              text(
                'Haha… Wow… That was really special. You actually made me… Ehm, never mind (blush). I have some chores to do, ',
              );
              show(s.callname, '$callname');
              text('. Was there something else I could help you with?');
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
    if (s.sexfeel >= 1 && s.likesadist >= 50 && s.descroll2 <= 5 && t.bite !== true) {
      html('<br><br>');
      if (s.descroll2 === 1) {
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          if (s.weatherroll >= 5 && s.sexfeel >= 3) {
            text('Mmh… ');
            show(s.callname, '$callname');
            text(', this was great. Please, fuck me harder next time. I deserve it!');
          } else {
            text("I wouldn't mind doing this again soon, ");
            show(s.callname, '$callname');
            text(' (smile).');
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
          if (s.sexfeel >= 4) {
            text('You want your obedient little slut to wash your cock now, ');
            show(s.callname, '$callname');
            text('? ');
            s.washmaster = true;
          } else {
            text('You were really hard, ');
            show(s.callname, '$callname');
            text('. I love getting… used like that (smile).');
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
          if (s.sexfeel >= 4) {
            text('You want me to lick your balls, ');
            show(s.callname, '$callname');
            text('? Please let me taste all that oozing fuck juice! ');
            s.washmaster = true;
          } else {
            text("That wasn't too bad, ");
            show(s.callname, '$callname');
            text(". I'm just gonna lie here and soak this moment.");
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
          if (s.weatherroll >= 5) {
            text('I hope I was good, ');
            show(s.callname, '$callname');
            text('? It really felt like you enjoyed my body (smile).');
          } else {
            text('I still feel your cock inside me. ');
            if (s.cock >= 3) {
              text("It's so huge. (smile)");
            } else {
              text('I hope we can do this again soon. (smile)');
            }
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
          text('Oow… that was… so wonderful, ');
          show(s.callname, '$callname');
          text('. Thank you.');
        });
      }
      text(' ');
    }
    text(' ');
    if (t.bite === true) {
      html('<br><br>');
      el('strong', {}, () => {
        show(s.girlname, '$girlname');
        text(':');
      });
      el('em', {}, () => {
        text(' ');
        if (s.afraid >= 5) {
          text(' ');
          if (s.descroll2 <= 2) {
            text("I… I'm sorry, okay. Fuck… It was just… Too much for me to take, okay?");
          }
          text(' ');
          if (s.descroll2 === 3) {
            text('Hey… Fuck. Please, don’t do that. I had to. I was… choking.');
          }
          text(' ');
          if (s.descroll2 >= 4) {
            text('Hey, I almost suffocated! I hope you understand.');
          }
          text(' ');
        } else {
          text(' ');
          if (s.descroll2 <= 2) {
            text('Fuck, what the hell was that? You almost suffocated me.');
          }
          text(' ');
          if (s.descroll2 === 3) {
            text('Alright, you had it coming, okay? Are you trying to choke me to death or what? ');
          }
          text(' ');
          if (s.descroll2 >= 4) {
            text(
              'Is that some kind of execution style you have here? Suffocating me to death? You had that bite coming, okay!',
            );
          }
          text(' ');
        }
        text(' ');
      });
      text(' ');
    }
    text(' ');
    if (s.sexfeel <= -8 && s.traitnymfo >= 50) {
      html('<br><br> Your terrible abuse has decreased ');
      show(s.girlnames, '$girlnames');
      html(' <strong>Nymphomaniac Trait value</strong> by one point! ');
      s.traitnymfo -= 1;
      text(' ');
    }
    text(' ');
    if (t.angermod >= 3 && (t.npc.willpower <= 0 || t.npc.traitjaded >= 75)) {
      t.angermod -= 2;
    }
    text(' ');
    if (t.angermod >= 1 && t.cumsatisfied !== true) {
      html('<br><br>');
      show(s.girlnames, '$girlnames');
      text(' ');
      el('strong', {}, () => {
        text('Anger (+');
        show(t.angermod, '_angermod');
        text(')');
      });
      text(' has increased! ');
      s.scarefactor += t.angermod;
      text(' ');
    }
    text(' ');
    if (t.happmod <= -1 && t.cumsatisfied !== true) {
      html('<br><br>');
      show(s.girlnames, '$girlnames');
      text(' ');
      el('strong', {}, () => {
        text('Happiness (');
        show(t.happmod, '_happmod');
        text(')');
      });
      text(' has decreased! ');
      s.happiness += t.happmod;
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.action3 === true && s.action1 === false) {
    text(' ');
    s.cash -= 1;
    text(' ');
    s.masterlove += 2;
    text(' ');
    s.stampoints += 1;
    text(' You lit a cigarette and share it with ');
    show(s.girlname, '$girlname');
    html(
      '. The strong, semi-psychedelic substances make both of you relaxed. <br><br><strong>Cash:</strong>' +
        ' -1$<br><strong>Stamina points increased</strong> (+1)<br>',
    );
    show(s.girlnames, '$girlnames');
    html(' <strong>Affection (+2)</strong> toward you has increased! ');
    s.daycount += 2;
    text(' ');
    addmins(12);
    text(' ');
  }
  text(' ');
  if (s.action1 === true && s.action3 === false) {
    text(' ');
    s.descroll = random(1, 7);
    text(' ');
    include('DiceRolls');
    text(' ');
    s.chance = s.likeoral;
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
    if (s.willpower >= 1) {
      s.chance -= s.willpower;
    }
    text(' ');
    if (s.willpower <= 9) {
      s.chance += 30;
    }
    text(' ');
    if (s.willpower <= 0) {
      s.chance += 70;
    }
    text(' ');
    s.chance += s.likesadist;
    text(' ');
    if (s.likesadist >= 50) {
      s.chance += 120;
    }
    text(' ');
    if (s.kind >= 60) {
      s.chance += 10;
    }
    text(' ');
    if (s.credit >= 500) {
      s.chance += 15;
    }
    text(' ');
    if (s.credit >= 1000) {
      s.chance += 15;
    }
    text(' ');
    if (s.manipulate >= 30) {
      s.chance += 10;
    }
    text(' ');
    if (s.manipulate >= 50) {
      s.chance += 15;
    }
    text(' ');
    if (s.manipulate >= 80) {
      s.chance += 20;
    }
    text(' ');
    if (t.npc.status === 5) {
      s.chance -= 25;
    }
    text(' ');
    if (s.arousal <= -8) {
      s.chance -= 10;
      text(' ');
    }
    text(' ');
    if (s.arousal <= -6) {
      s.chance -= 10;
      text('  ');
    }
    text(' ');
    if (s.arousal <= -5) {
      s.chance -= 10;
      text('  ');
    }
    text(' ');
    if (s.arousal <= -1) {
      s.chance -= 10;
      text('  ');
    }
    text(' ');
    if (s.arousal >= 1) {
      s.chance += 10;
      text('  ');
    }
    text(' ');
    if (s.arousal >= 3) {
      s.chance += 10;
      text(' ');
    }
    text(' ');
    if (s.arousal >= 6) {
      s.chance += 10;
      text('  ');
    }
    text(' ');
    if (s.arousal >= 8) {
      s.chance += 10;
      text(' ');
    }
    text(' ');
    t.event = true;
    text(' ');
    s.chance += s.afraid;
    text(' ');
    if (s.afraid >= 10) {
      s.chance += 20;
    }
    text(' ');
    if (s.afraid >= 10 && s.willpower <= 19) {
      s.chance += 40;
    }
    text(' ');
    if (s.afraid >= 20) {
      s.chance += 20;
    }
    text(' ');
    if (s.afraid >= 30) {
      s.chance += 50;
    }
    text(' ');
    if (s.mastercharm <= 20) {
      s.chance -= 10;
    }
    text(' ');
    if (s.mastercharm >= 70) {
      s.chance += 10;
    }
    text(' ');
    if (s.masterfilth <= 4) {
      s.chance -= 15;
    }
    text(' ');
    if (s.masterfilth <= 24) {
      s.chance -= 10;
    }
    text(' ');
    if (s.masterfilth <= 49) {
      s.chance -= 10;
    }
    text(' ');
    if (s.masterfilth >= 70) {
      s.chance += 5;
    }
    text(' ');
    if (s.masterlove <= 0) {
      s.chance -= 10;
    }
    text(' ');
    if (s.masterlove <= 19) {
      s.chance -= 10;
    }
    text(' ');
    if (s.masterlove <= 39) {
      s.chance -= 12;
    }
    text(' ');
    if (s.masterlove >= 75) {
      s.chance += 10;
    }
    text(' ');
    if (s.masterage >= 46) {
      s.chance -= 10;
    }
    text(' ');
    if (s.scarefactor >= 3) {
      s.chance -= 15;
    }
    text(' ');
    if (s.scarefactor >= 8) {
      s.chance -= 15;
    }
    text(' ');
    if (s.girlid === 13 && s.likesadist <= 29) {
      s.chance -= 60;
    }
    text(' ');
    s.descroll3 = random(1, 6);
    text(' ');
    if (s.willpower <= 0) {
      s.descroll3 -= 2;
    }
    text(' ');
    if (s.willpower <= 9) {
      s.descroll3 -= 1;
    }
    text(' ');
    if (s.willpower <= 39) {
      s.descroll3 -= 1;
    }
    text(' ');
    if (s.willpower >= 40 && s.likesadist <= 29) {
      s.descroll3 += 1;
    }
    text(' ');
    if (s.willpower >= 60 && s.likesadist <= 29) {
      s.descroll3 += 1;
    }
    text(' ');
    if (s.willpower >= 80 && s.likesadist <= 29) {
      s.descroll3 += 2;
    }
    text(' ');
    if (s.likesadist >= 30) {
      s.descroll3 -= 1;
    }
    text(' ');
    if (s.washcockrounds === 1) {
      text(' ');
      if (s.washmaster !== true) {
        text(' ');
        if (s.descroll === 1) {
          html(
            '<strong>You:</strong> <em>' +
              'My cock is a real mess, I want your tongue around my shaft and under my balls. Lick it clean!</em>',
          );
        }
        text(' ');
        if (s.descroll === 2) {
          html('<strong>You:</strong> ');
          el('em', {}, () => {
            text('I want you to lick away all ');
            if (s.hadanal) {
              text('sweat');
            }
            if (s.hadpussy) {
              text('cunt-juice');
            }
            if (s.hadoral) {
              text('remaining spit');
            }
            text(' on my cock. Get that tongue down there!');
          });
        }
        text(' ');
        if (s.descroll === 3) {
          html('<strong>You:</strong> ');
          el('em', {}, () => {
            text('I want you to place yourself between my legs and wash my cock with that ');
            if (s.body === 1) {
              text('little');
            }
            text(" tongue of yours. You're gonna taste the fuck we just had!");
          });
        }
        text(' ');
        if (s.descroll === 4) {
          html(
            '<strong>You:</strong> <em>' +
              'We’re not really finished yet. I want your face down between my legs – you’re gonna clean my cock before you do anything else. </em>',
          );
        }
        text(' ');
        if (s.descroll === 5) {
          html(
            '<strong>You:</strong> <em>' +
              'I want you to start working that cute little tongue of yours all over my dick. And lick my ball-sack really clean – it’s covered in sweat!</em>',
          );
        }
        text(' ');
        if (s.descroll === 6) {
          html(
            '<strong>You:</strong> <em>' +
              'Before we do anything else, that little mouth of yours is gonna make my cock sparkling clean. Get on your knees and start working!</em>',
          );
        }
        text(' ');
        if (s.descroll === 7) {
          html(
            '<strong>You:</strong> <em>' +
              'I want your tongue wrapped around my shaft before we do anything else. You’re gonna clean my cock really good!</em>',
          );
        }
        text(' ');
      } else {
        html(' <strong>You: </strong> ');
        el('em', {}, () => {
          text(' ');
          if (s.descroll <= 3) {
            text('Yes. Do it. Clean my balls good.');
          }
          text(' ');
          if (s.descroll === 4) {
            text('Good girl. You know your obligations. Get down with your tongue and lick my genitals clean.');
          }
          text(' ');
          if (s.descroll >= 5) {
            text('Yes. I don’t feel like taking a shower. Your tongue will suffice. Get on with it, ');
            if (s.wsex >= 1) {
              text('wife');
            } else {
              text('slave');
            }
            text('.');
          }
          text(' ');
        });
        text(' ');
      }
      html('<br><br>');
    }
    text(' ');
    if (s.willpower <= 0 && s.washcockrounds === 1) {
      text(' ');
      show(s.girlname, '$girlname');
      text(' is an obedient sex slave and doesn’t object at all. ');
    }
    text(' ');
    if (s.chance <= 0 && s.willpower >= 1 && s.washcockrounds === 1) {
      text(' ');
      t.event = true;
      text(' ');
      include('Fail');
      html('<br><br><strong>The girl refuses to obey!</strong><br><br>');
      if (s.girlid !== 13) {
        text(' ');
        if (s.sexfeel >= -1) {
          text(' ');
          if (s.descroll3 <= 1) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Ehm, no… No, I really can’t! It’s too disgusting!</em>');
          }
          text(' ');
          if (s.descroll3 === 2) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(" <em>Ehh… I prefer not too! It's out of the question, actually.</em>");
          }
          text(' ');
          if (s.descroll3 === 3) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>That sounds disgusting! I’d never agree to do something so degrading.</em>');
          }
          text(' ');
          if (s.descroll3 === 4) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>No… No way. It’ll just make me vomit.</em>');
          }
          text(' ');
          if (s.descroll3 === 5) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(
              ' <em>Eeew, that’s just gross! I’m shocked that you even came up with something so sick as that…</em>',
            );
          }
          text(' ');
          if (s.descroll3 === 6) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Are you insane? Haha, I’d never do something like that! Not even if you paid me!</em>');
          }
          text(' ');
          if (s.descroll3 >= 7) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Haha, no way! That’s just sick… I’m done here.</em>');
          }
          text(' ');
        } else {
          text(' ');
          if (s.descroll3 <= 1) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Please… I… I can’t… I… feel so ill…</em>');
          }
          text(' ');
          if (s.descroll3 === 2) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>No please… You’ve abused me enough.</em>');
          }
          text(' ');
          if (s.descroll3 === 3) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(" <em>No! It’s enough! I’ve had enough of this pervert shit you've done to me!</em>");
          }
          text(' ');
          if (s.descroll3 === 4) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>After this torture? Are you insane? Never!</em>');
          }
          text(' ');
          if (s.descroll3 === 5) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>What? You fucked me like a ragdoll and now you ask for this?</em>');
          }
          text(' ');
          if (s.descroll3 >= 6) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text('Dream on! That’s just sick! ');
              if (s.sexfeel <= -4) {
                text('You’ve fucked me like that and now you want to degrade me further? No way!');
              }
            });
          }
          text(' ');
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
          if (s.descroll3 <= 0) {
            text(
              'That isn’t actually sex, is it? I mean, I already made you cum. So, as far as I’m concerned, that isn’t part of our agreement. Feel free to use the shower after me if you want to clean yourself up.',
            );
          }
          text(' ');
          if (s.descroll3 === 1) {
            text('What? No. I will not include something so hideous in our agreement.');
          }
          text(' ');
          if (s.descroll3 === 2) {
            text("Ehm, sorry. I think that's a line I don't want to cross regarding our sexual agreement. Okay?");
          }
          text(' ');
          if (s.descroll3 === 3) {
            text('I agree – hygiene is important. You can use the shower as soon as I’m finished – okay?');
          }
          text(' ');
          if (s.descroll3 === 4) {
            text(
              'Maybe whores and sluts will do that for you if you toss a couple of extra coins at them, but not me.',
            );
          }
          text(' ');
          if (s.descroll3 >= 5) {
            text('Ehm – no. That falls beyond the scope of our agreement, as far as I’m concerned.');
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.chance >= 1 && s.willpower >= 1 && s.washcockrounds === 1) {
      text(' ');
      if (s.washmaster !== true) {
        text(' ');
        t.event = true;
        text(' ');
        include('Success');
        html('<br><br><strong>The girl agrees to your proposal.</strong><br><br>');
        s.pic = 12;
        if (s.sexfeel >= -1 && s.girlid !== 13) {
          text(' ');
          if (s.descroll3 <= 1) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text('Well… sure ');
              show(s.callname, '$callname');
              text(', I’ll do it if you want me to.');
            });
          }
          text(' ');
          if (s.descroll3 === 2) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text('Well, alright. I guess I should serve your cock, ');
              show(s.callname, '$callname');
              text('.');
            });
          }
          text(' ');
          if (s.descroll3 === 3) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Alright, I’ll do it.</em>');
          }
          text(' ');
          if (s.descroll3 === 4) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>You’re really kinky…</em>');
          }
          text(' ');
          if (s.descroll3 === 5) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text('Ok, I’ll do it. Let me taste you, ');
              show(s.callname, '$callname');
              text('.');
            });
          }
          text(' ');
          if (s.descroll3 >= 6) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em> Sure…</em>');
          }
          text(' ');
        } else {
          text(' ');
          if (s.descroll3 <= 1) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text('I… I guess I could do it, if that’s… If that’s what ');
              show(s.callname, '$callname');
              text(' really wants...');
            });
          }
          text(' ');
          if (s.descroll3 === 2) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text('Well, okay, ');
              show(s.callname, '$callname');
              text(', if you insist…');
            });
          }
          text(' ');
          if (s.descroll3 === 3) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Do I have to? I’m really, really sore and… well, ok, if you insist… I’ll do it…</em>');
          }
          text(' ');
          if (s.descroll3 === 4) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Alright. Just let me catch my breath, okay? I’m not feeling very well.</em>');
          }
          text(' ');
          if (s.descroll3 === 5) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              if (s.sexfeel >= -3) {
                text('Fuck…do I really have to? Well, ok, if you insist.');
              } else {
                text(
                  "Do I really have to? After that awful shit we just did? Well, okay, but you gotta promise to leave me alone after we're done!",
                );
              }
            });
          }
          text(' ');
          if (s.descroll3 === 6) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Alright, I’ll do it, even if I’m not feeling very good.</em>');
          }
          text(' ');
          if (s.descroll3 >= 7) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(
              ' <em>' +
                " Well… fuck… Okay, I'll do it. If you insist and leave me alone for the rest of the day. I need to get some sleep… </em>",
            );
          }
          text(' ');
        }
        text(' ');
      } else {
        html(' The girl smiles at you and crawls down toward your groin, while whispering suggestively: <br><br>');
        el('em', {}, () => {
          text(' ');
          if (s.descroll3 <= 4) {
            text("I'm always happy to serve you, ");
            show(s.callname, '$callname');
            text('.');
          }
          text(' ');
          if (s.descroll3 >= 5) {
            text("Mmh… I promise you'll be happy with the results!");
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.chance >= 1 || s.willpower <= 0) {
      text(' ');
      s.pic = 12;
      text('  ');
      if (s.washcockrounds === 1) {
        html('<br><br>');
        if (s.descroll3 <= -2) {
          text('Your ');
          if (s.wsex >= 1) {
            text('wife');
          } else {
            text('slave');
          }
          html(
            ' crawls into position and starts her degrading chores by giving your shaft a long stroke with her tongue – working it from the root up to right below the cockhead. She then mouths the tip of your penis and cleans the entire glans with her lips – making sure she’s getting every drop of filth away. <br>' +
              '<br>After focusing on your shaft for almost a quarter of an hour, ',
          );
          show(s.girlname, '$girlname');
          text(
            ' moves down to your ball-sack and gives it a sensual treatment with her mouth, that lasts for another ten minutes. Her slurping sounds are mesmerizing, and they almost turn your flaccid penis back into a hardon.',
          );
        }
        text(' ');
        if (s.descroll3 === -1) {
          text(' ');
          show(s.girlname, '$girlname');
          text(' sticks her ');
          if (t.npc.age <= 19) {
            text('teenage');
          }
          text(
            ' ass out during the submissive crawl toward you, causing your flaccid penis to regain some of its earlier rigidity.',
          );
          if (t.npc.belted >= 2) {
            text(
              'Watching her tight dildo belt wrapped around her waist adds another flair of perversion to the scene.',
            );
          }
          text(
            ' When the girl is in position, she starts her chores by licking and sucking your balls with exceptional tenderness. A few minutes in, strings of saliva connect your groin with ',
          );
          show(s.girlnames, '$girlnames');
          text(' mouth, looking almost like an octopus clinging to its prey.');
        }
        text(' ');
        if (s.descroll3 === 0) {
          text(' ');
          show(s.girlname, '$girlname');
          html(
            " grabs your flaccid penis and moves her tongue toward the area between your shaft and ball-sack, that's covered with sweat and other pungent fluids. She mops this area for several minutes before letting her tongue ascend to the underside of your penis, which she works with surprising thoroughness.<br>" +
              "<br> She's almost overdoing it – making sure that she frees it from any remaining manjuices. ",
          );
        }
        text(' ');
        if (s.descroll3 === 1) {
          text(' ');
          show(s.girlname, '$girlname');
          html(
            ' does everything a good girl should – she wants to please you with her entire body, meaning that you’re getting an outstretched ass, pouting lips, and a submissive glance during the whole session.<br>' +
              '<br>' +
              ' Her mouth moves all over your genital area but focuses mostly on the ball-sack, which is in greatest need of a good cleaning. And she does her chores more than thoroughly. ',
          );
          show(s.girlname, '$girlname');
          text(
            ' covers every inch of flesh with her tongue, ready to be pressed between your legs all day if that is what it takes to make you satisfied. ',
          );
        }
        text(' ');
        if (s.descroll3 === 2) {
          text(' ');
          show(s.girlname, '$girlname');
          text(
            " cleans your cock dutifully – making sure she’s getting most of your grime and sweat away with her mouth. She focuses mostly on the upper part of your cock, but gulps the entire flaccid shaft on a couple of occasions. During those occasions, the girl's close to turning your cock erect again as she pulls it out slowly while lashing it with her tongue - almost how an automatic car wash used to clean a car in the old world.",
          );
        }
        text(' ');
        if (s.descroll3 === 3) {
          text(' After placing herself next to you and bending over your lap, ');
          show(s.girlname, '$girlname');
          text(
            ' begins her degrading chore by kissing and licking the upper side of your flaccid penis with tenderness and devotion. She works it for over ten minutes but occasionally drops her lips over your ball-sack.',
          );
        }
        text(' ');
        if (s.descroll3 === 4) {
          text(' ');
          show(s.girlname, '$girlname');
          text(' starts her chores by ');
          if (s.cock >= 3) {
            text('cramming');
          } else {
            text('putting');
          }
          html(
            " the upper half of your cock into her mouth and rinse it by letting her tongue run up and down the shaft's underside. Your penis is soaked in saliva as she pulls it out, but her lips collect all bits of bodily fluids, and she makes sure she swallows each drop.<br>" +
              "<br> When the girl's pleased with her work, ",
          );
          show(s.girlname, '$girlname');
          text(' moves further down to your ball-sack and gives it as much attention as she did with your shaft. ');
          if (s.body === 1) {
            text('Unfortunately, your ');
            if (s.wsex >= 1) {
              text('wife');
            } else {
              text('slave');
            }
            text(
              ' is too small to take your scrotum satisfyingly, and you watch how she fails to hold your testicles inside her mouth for longer than a second.',
            );
          }
        }
        text(' ');
        if (s.descroll3 === 5) {
          text(' ');
          show(s.girlname, '$girlname');
          text(
            ' begins her degrading act by lowering herself over your flaccid penis and bathe it in a stimulating flow of kisses. A couple of minutes later, the cockhead has searched its way into her mouth, but she’s not letting herself get too deep down into the mess - deliberately avoiding any area that’s too smelly and dirty. ',
          );
          s.event2 = true;
          text(' ');
        }
        text(' ');
        if (s.descroll3 >= 6) {
          html(
            " With a cocky smile, the girl lowers herself over your penis and starts licking it. But she's almost too rough. Your tenderness makes it uncomfortable, but you manage to hold yourself from showing any signs of sensitivity. <br>" +
              '<br>' +
              "A few minutes in, you’ve become further bruised by her hurried, dominant way, and you're almost trembling from fright when her mouth moves over your ball-sack, not knowing if she'll suck it too hard.",
          );
          s.event3 = true;
          text(' ');
        }
        html('<br><div class="tex10px"><br></div><strong>Your hygiene has improved!</strong> ');
        s.masterfilth += 3;
        text(' ');
        s.hunger += 1;
        text(' ');
        if (s.likesadist <= 29) {
          s.masterlove -= 1;
          s.scarefactor += 1;
        }
        text(' ');
        s.humiliation += 3;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.washcockrounds === 2) {
      text(' ');
      s.descroll = random(1, 5);
      text(' ');
      s.chance += 30;
      text(' ');
      if (s.event2 === false && s.event3 === false) {
        text(' ');
        if (s.descroll === 1) {
          html('<strong>You:</strong> <em>That’s it. Good girl… Go on!</em>');
        }
        text(' ');
        if (s.descroll === 2) {
          html('<strong>You:</strong> ');
          el('em', {}, () => {
            text('What a good ');
            if (s.body === 1) {
              text('little');
            }
            text(" tongue you've got there! Go on!");
          });
        }
        text(' ');
        if (s.descroll === 3) {
          html(
            '<strong>You:</strong> <em>' +
              "That’s perfect… Now, move your tongue harder and make sure you're getting everything! I want it cleaner than a scrubbed plate!</em>",
          );
        }
        text(' ');
        if (s.descroll === 4) {
          html(
            '<strong>You:</strong> <em>' +
              'Ohh… yeah… I almost wanna fuck you again! Go on! More licking! I’m not clean yet.</em>',
          );
        }
        text(' ');
        if (s.descroll === 5) {
          html(
            '<strong>You:</strong> <em>' +
              'That’s soo good… But I’m not clean yet. You have to work harder, and really lick up all of that oozing fuckjuice if you want me to say this is over.</em>',
          );
        }
        text(' ');
      }
      text(' ');
      if (s.event2 === true) {
        text(' ');
        s.descroll = random(1, 3);
        text(' ');
        if (s.descroll === 1) {
          html('<strong>You:</strong> <em>You’re not doing it good enough. Go deeper! Take it all in!</em>');
        }
        text(' ');
        if (s.descroll === 2) {
          html(
            '<strong>You:</strong> <em>' +
              'You have to plant your face between my shaft and my ball-sack if you’re gonna get some work done here. Come on!</em>',
          );
        }
        text(' ');
        if (s.descroll === 3) {
          html(
            '<strong>You:</strong> <em>' +
              'You have to work that tongue better. I want it really deep between my balls! Go on! Lick them!</em>',
          );
        }
        text(' ');
      }
      text(' ');
      if (s.event3 === true) {
        text(' ');
        s.descroll = random(1, 3);
        text(' ');
        if (s.descroll === 1) {
          html('<strong>You:</strong> <em>Fuck! Take it easy! Don’t fucking eat me!</em>');
        }
        text(' ');
        if (s.descroll === 2) {
          html('<strong>You:</strong> <em>Don’t fucking bite me like that, okay? Take it slower!</em>');
        }
        text(' ');
        if (s.descroll === 3) {
          html(
            '<strong>You:</strong> <em>' +
              'Oow… My sack is not a fucking apple! Take it easier! Go on, show me that you can do.</em>',
          );
        }
        text(' ');
      }
      text(' ');
      if (s.chance <= 0) {
        html('<br><br><strong>The girl refuses to continue!</strong><br><br>');
        if (s.descroll3 <= 1) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text('I… I… cannot continue. I’ll vomit all over you, ');
            show(s.callname, '$callname');
            text('!');
          });
        }
        text(' ');
        if (s.descroll3 === 2) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text('I’ve had enough… please, ');
            show(s.callname, '$callname');
            text(', I’m really sick and I’ll throw up if I continue!');
          });
        }
        text(' ');
        if (s.descroll3 === 3) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>No this is so disgusting! I’m gonna get sick if I continue!</em>');
        }
        text(' ');
        if (s.descroll3 === 4) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            if (s.body >= 2) {
              text('I can’t go on! Your taste, it’s… It’s too disgusting!');
            } else {
              text("Why are you doing this to me? My body can't stand this anymore!");
            }
            text(' ');
          });
        }
        text(' ');
        if (s.descroll3 === 5) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>Fuck, this was more gross than I thought!</em>');
        }
        text(' ');
        if (s.descroll3 === 6) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>No… fuck this! I only did it because you asked me. I never thought it would taste so bad!</em>');
        }
        text(' ');
        if (s.descroll3 >= 7) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>Shit… This was really fucking awful!</em>');
        }
        text(' ');
      }
      text(' ');
      if (s.chance >= 1) {
        html('<br><br>');
        if (s.descroll3 <= -1) {
          text(' As you force your ');
          show(t.callit, '_callit');
          html(
            " to continue, she moves her mouth deep down between your testicles and gives your ball-sack an exceptionally thorough cleaning. It's so deep that she's occasionally touching your anus with her tongue. <br>" +
              '<br>',
          );
          show(s.girlnames, '$girlnames');
          text(
            " gazing at you submissively all the time and sticks her ass out to make you aware that it’s yours to fuck if you’d crave for anal sex, or if you'd feel like giving it a good whipping. After several minutes of degradation, you finally free the girl from her chore. ",
          );
          s.willpower -= 1;
          text(' ');
        }
        text(' ');
        if (s.descroll3 === 0) {
          text(' Your ');
          if (s.wsex >= 1) {
            text('wife');
          } else {
            text('slave');
          }
          text(
            ' continues to lap your cock and ball-sack with sweeping motions. By now, her tongue has given you a careful cleaning, and before finishing up, ',
          );
          show(s.girlnames, '$girlnames');
          text(' lips scrape your shaft one last time, making sure no fluids or spots are left out. ');
          s.willpower -= 1;
          text(' ');
        }
        text(' ');
        if (s.descroll3 === 1) {
          text(' As ');
          show(s.girlname, '$girlname');
          text(
            ' continues her submissive act, she puts a lot of effort into rubbing and kissing the top of your penis, making you both clean and sexually re-stimulated. After working your cockhead for almost ten minutes, the girl moves her tongue over your ball-sack one last time before finishing. ',
          );
          if (s.oralxp >= 70) {
            html('<br><br>');
            show(s.girlnames, '$girlnames');
            text(' skill has enticed you in such a way that you’re able to have sex again! ');
            s.hascummed = false;
            s.cumbuild = 5;
          }
          s.willpower -= 1;
          text('  ');
        }
        text(' ');
        if (s.descroll3 === 2) {
          text(
            ' As the girl continues, she gives you a complete cleanse that strains her jaws and tongue to their utmost. ',
          );
          show(s.girlnames, '$girlnames');
          html(
            " engulfing deed involves every part of your groin - the ball-sack, your shaft's over-, and underside, and even your perineum when she parks her tongue just an inch away from your anus. <br>" +
              '<br>' +
              'Before finishing, the girl gulps your flaccid cock one last time and scrapes it free from any remaining sweat with her lips as she’s pulling it out. ',
          );
          s.willpower -= 1;
          text('  ');
        }
        text(' ');
        if (s.descroll3 === 3) {
          text(' ');
          show(s.girlname, '$girlname');
          text(
            " continues by focusing solely on your cock. She overwhelms it with kisses and laps the shaft's underside for several minutes before moving further up to the cockhead. ",
          );
          if (s.masterfilth <= 19) {
            text(
              'The disgust must be tough to endure, though, since your genital area reeks from body fluids and sweat.',
            );
          }
          html('<br><br>After one more round with her tongue buried at the penis root, ');
          show(s.girlname, '$girlname');
          text(' finishes up and leaves your groin at least somewhat cleaner than before. ');
          s.willpower -= 1;
          text(' ');
        }
        text(' ');
        if (s.descroll3 === 4) {
          text(
            " She continues her duties by focusing on the lower part of your genitals, putting an extraordinary effort into lapping every inch of flesh that makes out her master's ball-sack. ",
          );
          show(s.girlnames, '$girlnames');
          html(
            ' tongue moves over your testicles, down to your perineum, and into the soft tissue right below the penis root.  <br>' +
              '<br>' +
              " After gobbling, licking, and sucking for over ten minutes, the girl's saliva has drenched your groin, but she doesn't finish until it's all licked up and your cock has been wiped clean.  ",
          );
          s.willpower -= 1;
          text(' ');
        }
        text(' ');
        if (s.descroll3 === 5) {
          text(' As ');
          show(s.girlname, '$girlname');
          html(
            " continues, her focus grows sloppier, and she's wrenching both her tongue and stomach trying to withstand something that's become too degrading for her to handle mentally. She’s licking your ball-sack and kissing your shaft but fails to do any real, thorough work. <br>" +
              '<br>The girl sighs from relief when you declare her duties completed - although barely approved. ',
          );
        }
        text(' ');
        if (s.descroll3 >= 6) {
          text(' As ');
          show(s.girlname, '$girlname');
          text(' proceeds, ');
          if (s.event3) {
            text(
              " you feel that she hasn’t listened to your commands to slow the fuck down. There's not even a touch of your desired tenderness as the girl continues her coarseness that's by now becoming seriously painful. You let her do another minute of reckless slurping before ending the act yourself. ",
            );
            s.defcount += 1;
          } else {
            text(
              "she moves her technique into an accelerated phase, slurping away with significantly more roughness that causes you discomfort and pain instead of the tender post-sexual stimulation you wanted. You have to squint your eyes from pain as she sucks your balls way too hard, and you're actually relieved when she finishes.",
            );
          }
        }
        html('<br><br>');
        s.daycount += 2;
        addmins(12);
        html(' <strong>Your hygiene has improved!</strong> ');
        s.masterfilth += 10;
        text(' ');
        s.hunger += 1;
        text(' ');
        if (s.likesadist <= 29) {
          s.masterlove -= 1;
          s.scarefactor += 1;
        }
        text(' ');
        s.humiliation += 5;
        text(' ');
      }
      text(' ');
    }
    text(' ');
  }
}
